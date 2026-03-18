let todos = [];

class Todo {
    constructor(data) {
        this._id = Date.now().toString();
        this.text = data.text;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    static async find() {
        return todos;
    }

    async save() {
        todos.push(this);
        return this;
    }

    static async findByIdAndDelete(id) {
        const origLength = todos.length;
        todos = todos.filter(t => t._id !== id);
        if (origLength !== todos.length) {
            return { _id: id }; // simulated deleted object
        }
        return null;
    }
}

module.exports = Todo;