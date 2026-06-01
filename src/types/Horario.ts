// Intervalo de funcionamento (um turno
export interface IntervaloHorario {
    inicio: string;
    fim: string;
}

export default interface Horario {
    [dia: string]: IntervaloHorario[];
}
