import { makeAutoObservable } from "mobx";

class RootStore {
    private _count: number = 0;
    constructor() {
        makeAutoObservable(this);
    }
    set count(newCount: number) {
        this._count = newCount;
    }
    get count() {
        return this._count;
    }
}

export default RootStore;
