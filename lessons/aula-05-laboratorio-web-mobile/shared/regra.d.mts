export const MINIMO_CARACTERES:number; export const MAXIMO_CARACTERES:number;
export type Estado = {titulo:string;total:number;ultima:string;erro:string;sucesso:string};
export function validarTitulo(valor:string):{valido:boolean;texto:string;erro:string};
export function novoEstado():Estado;
export function editar(estado:Estado,titulo:string):Estado;
export function registrar(estado:Estado):Estado;
