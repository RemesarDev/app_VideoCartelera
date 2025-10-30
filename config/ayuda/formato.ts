export class FormatearPresupuesto{
    public static formato(value: number): string {
        return new Intl.NumberFormat('en-US',{style: 'currency', currency:'USD'}).format(value);
    }
}