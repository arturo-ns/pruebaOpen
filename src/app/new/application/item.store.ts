import { computed, inject, Injectable, signal } from '@angular/core';
// TODO: Cambia 'Group' y 'Item' por tus entidades
import { Group } from '../domain/model/group.entity';
import { Item } from '../domain/model/item.entity';
// TODO: Cambia 'ItemApi' por tu servicio de API
import { ItemApi } from '../infrastructure/item.api';

@Injectable({ providedIn: 'root' })
export class ItemStore {
  private groupsSignal = signal<Group[]>([]);
  private itemsSignal = signal<Record<string, Item[]>>({});
  private itemApi = inject(ItemApi);

  readonly groups = computed(() => this.groupsSignal());
  readonly items = computed(() => this.itemsSignal());
  public currentGroupItems = computed(() => this.itemsSignal()[this.currentGroup?.id] ?? []);
  private _currentGroup!: Group;

  loadGroups() {
    if (this.groupsSignal().length === 0) {
      this.itemApi.getGroups().subscribe(groups => {
        this.groupsSignal.set(groups);
        this.currentGroup = groups[0];
        this.loadItemsForCurrentGroup();
      });
    }
  }

  loadItemsForCurrentGroup() {
    const current = this.itemsSignal() ?? {};
    const group = this._currentGroup;
    if (!current[group.id]) {
      this.itemApi.getItemsByGroupId(group.id).subscribe(items => {
        this.itemsSignal.set({ ...current, [group.id]: items });
      });
    }
  }

  get currentGroup(): Group {
    return this._currentGroup;
  }

  set currentGroup(value: Group) {
    this._currentGroup = value;
    this.loadItemsForCurrentGroup();
  }
}