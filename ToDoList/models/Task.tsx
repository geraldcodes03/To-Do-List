class Task {
    name:string
    id:number
    complete:boolean

    constructor(name: string) {
        this.name = name;
        this.id = Date.now();
        this.complete = false;
    }

    toggleComplete() {
        this.complete = !this.complete
    }
}

export default Task;