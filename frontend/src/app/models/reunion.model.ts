export interface Reunion {
    id: number;
    fecha: string;
    hora: string;
    lugar: number;
    lugar_nombre?: string;
    descripcion: string;
    cliente: number;
    cliente_nombre?: string;
    cliente_apellidos?: string;
}

export interface ReunionCreate {
    fecha: string;
    hora: string;
    lugar: number;
    descripcion: string;
    cliente: number;
}
