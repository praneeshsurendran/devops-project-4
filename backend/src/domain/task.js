export const TASK_STATUSES = ['TODO', 'IN_PROGRESS', 'DONE'];

export class Task {
  constructor({ id, title, description = '', status = 'TODO', createdAt, updatedAt }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.status = status;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
