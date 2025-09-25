// TODO: Cambia 'Group' por el nombre de tu entidad agrupadora (por ejemplo, Categoria, Autor, Proyecto)
export class Group {
    // TODO: Modifica los campos según tu modelo de datos
    id: string;
    name: string;
    url: string; // TODO: Cambia o elimina si no aplica
    logoUrl: string; // TODO: Cambia el nombre si tu campo de logo es diferente
  
    constructor() {
      this.id = '';
      this.name = '';
      this.url = '';
      this.logoUrl = '';
    }
  }