export class PrismaTaskRepository {
  constructor(prisma) {
    this.prisma = prisma;
  }

  findAll() {
    return this.prisma.task.findMany({ orderBy: { createdAt: 'desc' } });
  }

  findById(id) {
    return this.prisma.task.findUnique({ where: { id } });
  }

  create(data) {
    return this.prisma.task.create({ data });
  }

  update(id, data) {
    return this.prisma.task.update({ where: { id }, data });
  }

  delete(id) {
    return this.prisma.task.delete({ where: { id } });
  }
}
