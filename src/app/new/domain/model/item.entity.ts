// TODO: Cambia 'Item' por el nombre de tu entidad principal (por ejemplo, Producto, Post, Usuario)
import { Group } from './group.entity'; // TODO: Cambia 'Group' por la entidad relacionada si aplica

export class Item {
  // TODO: Modifica los campos según tu modelo de datos
  title: string;
  description: string;
  url: string;
  imageUrl: string; // TODO: Cambia el nombre si tu campo de imagen es diferente
  publishedAt: string; // TODO: Cambia o elimina si no aplica
  group: Group; // TODO: Cambia 'group' por la relación que tenga tu entidad

  constructor() {
    this.title = '';
    this.description = '';
    this.url = '';
    this.imageUrl = '';
    this.publishedAt = '';
    this.group = new Group(); // TODO: Cambia por la entidad relacionada o elimina si no aplica
  }
}