export const perfil = { id: "elam-jardim-final", nome: "stub", tipo: "acao" };
export function sons(){return [];}
export function expressoes(){return [{t:0,expr:"neutro"}];}
export function construir(THREE, kit){ const root=new THREE.Group(); return { root, atualizar(){ return { miguel:{visivel:false} }; }, planos(m,fim,inicio){ return [{inicio,fim,fn:()=>({pos:new THREE.Vector3(0,2,8),alvo:new THREE.Vector3(0,1,0),fov:45})}]; } }; }
