export default class Task {
    constructor(value) {
        this.id = crypto.randomUUID();
        this.value = value;
        this.completed = false;
    }
}