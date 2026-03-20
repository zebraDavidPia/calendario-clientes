export interface Lugar {
    id: number;
    nombre: string;
    direccion: string;
    horario_apertura: string;
    horario_cierre: string;
    disponible?: boolean | null;
}
