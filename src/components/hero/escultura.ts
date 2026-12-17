/**
 * ALTIVE FORM 01 — escultura 3D da hero.
 *
 * Um nó (torus knot) branco acetinado que, controlado pelo scroll, se
 * desdobra num painel plano 16:10 — o "ecrã" onde aparece o website.
 * O desdobrar é feito com morph targets: cada vértice do nó tem uma
 * posição de destino no painel, calculada a partir das suas coordenadas
 * (u ao longo do nó → largura; ângulo do tubo → altura).
 */
import {
  ACESFilmicToneMapping,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  Quaternion,
  Scene,
  SRGBColorSpace,
  TorusKnotGeometry,
  Vector3,
  WebGLRenderer,
  Euler,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export const PAINEL_L = 1.6; // largura do painel em unidades do mundo (antes de escalar)
export const PAINEL_A = 1.0; // altura (16:10)
const RAIO_NO = 1;
const TUBO = 0.36;
export const ALTURA_NO = 3.1; // extensão aproximada do nó, para dimensionar

export interface EstadoEscultura {
  morph: number; // 0 = nó, 1 = painel
  alinhar: number; // 0 = rotação do nó, 1 = de frente para a câmara
  giro: number; // rotação extra conduzida pelo scroll (radianos)
  x: number; // posição em píxeis relativa ao centro do canvas
  y: number;
  escala: number; // em píxeis por unidade do mundo
  opacidade: number;
}

export interface Escultura {
  render: (tempo: number) => void;
  redimensionar: (largura: number, altura: number) => void;
  destruir: () => void;
  estado: EstadoEscultura;
}

export function webglDisponivel(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export async function criarEscultura(canvas: HTMLCanvasElement, opcoes: { leve: boolean }): Promise<Escultura> {
  const { leve } = opcoes;

  const renderer = new WebGLRenderer({
    canvas,
    antialias: !leve,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, leve ? 1.5 : 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);

  const cena = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const ambiente = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  cena.environment = ambiente;

  const fov = 30;
  const distancia = 10;
  const camara = new PerspectiveCamera(fov, 1, 0.1, 100);
  camara.position.set(0, 0, distancia);

  const luz = new DirectionalLight(0xffffff, 1.4);
  luz.position.set(-3, 4, 6);
  cena.add(luz);
  const contraluz = new DirectionalLight(0xfff4ea, 0.6);
  contraluz.position.set(4, -2, -3);
  cena.add(contraluz);

  // ---------- Geometria com morph target ----------
  const segT = leve ? 200 : 320;
  const segR = leve ? 28 : 40;
  const geo = new TorusKnotGeometry(RAIO_NO, TUBO, segT, segR, 2, 3) as BufferGeometry;
  const pos = geo.getAttribute("position") as BufferAttribute;
  const alvo = new Float32Array(pos.count * 3);
  const espessura = 0.025;
  for (let i = 0; i <= segT; i++) {
    const u = i / segT;
    for (let j = 0; j <= segR; j++) {
      const v = (j / segR) * Math.PI * 2;
      const k = (i * (segR + 1) + j) * 3;
      // Secção do tubo achatada num retângulo de cantos suaves
      const c = Math.cos(v);
      const s = Math.sin(v);
      const yy = Math.sign(c) * Math.min(1, Math.abs(c) * 1.25);
      alvo[k] = (u - 0.5) * PAINEL_L;
      alvo[k + 1] = yy * (PAINEL_A / 2);
      alvo[k + 2] = s * espessura;
    }
  }
  // Normais do alvo
  const geoAlvo = new BufferGeometry();
  geoAlvo.setAttribute("position", new BufferAttribute(alvo, 3));
  geoAlvo.setIndex(geo.getIndex());
  geoAlvo.computeVertexNormals();
  geo.morphAttributes.position = [new BufferAttribute(alvo, 3)];
  geo.morphAttributes.normal = [geoAlvo.getAttribute("normal") as BufferAttribute];
  geoAlvo.dispose();

  // Em aparelhos modestos usa um material mais simples (shader mais leve)
  const material = leve
    ? new MeshStandardMaterial({ color: new Color("#efede8"), roughness: 0.3, metalness: 0, transparent: true })
    : new MeshPhysicalMaterial({
        color: new Color("#efede8"),
        roughness: 0.32,
        metalness: 0,
        clearcoat: 0.55,
        clearcoatRoughness: 0.28,
        sheen: 0.6,
        sheenRoughness: 0.5,
        sheenColor: new Color("#ffffff"),
        transparent: true,
      });

  const malha = new Mesh(geo, material);
  malha.morphTargetInfluences = [0];
  cena.add(malha);

  // Rotação de base do nó (pose escultórica) e rotação final (de frente)
  const qNo = new Quaternion().setFromEuler(new Euler(0.35, -0.5, 0.18));
  const qFrente = new Quaternion();
  const qGiro = new Quaternion();
  const eixoY = new Vector3(0, 1, 0);
  const qTmp = new Quaternion();

  const estado: EstadoEscultura = {
    morph: 0,
    alinhar: 0,
    giro: 0,
    x: 0,
    y: 0,
    escala: 100,
    opacidade: 1,
  };

  let largura = 1;
  let altura = 1;
  // unidades do mundo por píxel, no plano z = 0
  let mundoPorPx = 1;

  function redimensionar(l: number, a: number) {
    largura = Math.max(1, l);
    altura = Math.max(1, a);
    renderer.setSize(largura, altura, false);
    camara.aspect = largura / altura;
    camara.updateProjectionMatrix();
    const alturaMundo = 2 * distancia * Math.tan((fov * Math.PI) / 360);
    mundoPorPx = alturaMundo / altura;
  }

  function render(tempo: number) {
    const e = estado;
    const m = Math.min(1, Math.max(0, e.morph));
    malha.morphTargetInfluences![0] = m;

    // Flutuação subtil enquanto é escultura (desaparece ao virar ecrã)
    const flut = (1 - e.alinhar) * Math.sin(tempo * 0.0008) * 0.04;

    qGiro.setFromAxisAngle(eixoY, e.giro * (1 - e.alinhar));
    qTmp.copy(qGiro).multiply(qNo);
    malha.quaternion.copy(qTmp).slerp(qFrente, e.alinhar);

    const s = e.escala * mundoPorPx;
    malha.scale.setScalar(s);
    malha.position.set(e.x * mundoPorPx, -e.y * mundoPorPx + flut, 0);
    material.opacity = e.opacidade;
    malha.visible = e.opacidade > 0.001;

    renderer.render(cena, camara);
  }

  function destruir() {
    geo.dispose();
    material.dispose();
    ambiente.dispose();
    pmrem.dispose();
    renderer.dispose();
  }

  // Compila os shaders de forma assíncrona (evita bloquear a página)
  try {
    await renderer.compileAsync(cena, camara);
  } catch {
    /* sem suporte: compila no primeiro render */
  }

  return { render, redimensionar, destruir, estado };
}
