import { prisma } from "@/config/prisma";
import Blog from "@/model/blog.model";

export interface BlogType {
    id: string;
    title: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

export type BlogInput = Pick<BlogType, "title" | "description">;

export interface IBlogRepository {
    create(data: BlogInput): Promise<BlogType>;
    findById(id: string): Promise<BlogType | null>;
    findAll(): Promise<BlogType[] | null>;
    findByTitle(title: string): Promise<BlogType | null>;
    update(id: string, data: Partial<BlogInput>): Promise<BlogType | null>;
    delete(id: string): Promise<BlogType | null>;
}

class BlogRepository implements IBlogRepository {
    public async create(data: BlogInput): Promise<BlogType> {
        let mongoCreatedPgId: string | null = null;

        try {
            return await prisma.$transaction(async (tx) => {
                const pgBlog = await tx.blog.create({
                    data,
                });

                await Blog.create({
                    pgId: pgBlog.id,
                    title: pgBlog.title,
                    description: pgBlog.description,
                });
                mongoCreatedPgId = pgBlog.id;

                return pgBlog;
            });
        } catch (err) {
            if (mongoCreatedPgId) {
                await Blog.findOneAndDelete({ pgId: mongoCreatedPgId }).catch(console.error);
            }
            throw err;
        }
    }

    public async findById(id: string): Promise<BlogType | null> {
        return prisma.blog.findUnique({
            where: { id },
        });
    }

    public async findAll(): Promise<BlogType[] | null> {
        return prisma.blog.findMany();
    }

    public async findByTitle(title: string): Promise<BlogType | null> {
        return prisma.blog.findUnique({
            where: { title },
        });
    }

    public async update(id: string, data: Partial<BlogInput>): Promise<BlogType | null> {
        const existing = await this.findById(id);
        if (!existing) return null;

        const previousMongoBlog = await Blog.findOne({ pgId: id });
        let mongoUpdated = false;

        try {
            return await prisma.$transaction(async (tx) => {
                const pgBlog = await tx.blog.update({
                    where: { id },
                    data,
                });

                await Blog.findOneAndUpdate({ pgId: pgBlog.id }, data, {
                    new: true,
                    runValidators: true,
                });
                mongoUpdated = true;

                return pgBlog;
            });
        } catch (err) {
            if (mongoUpdated && previousMongoBlog) {
                await Blog.findOneAndUpdate(
                    { pgId: id },
                    {
                        title: previousMongoBlog.title,
                        description: previousMongoBlog.description,
                    },
                ).catch(console.error);
            }
            throw err;
        }
    }

    public async delete(id: string): Promise<BlogType | null> {
        return prisma.$transaction(async (tx) => {
            const existing = await tx.blog.findUnique({
                where: { id },
                select: { id: true },
            });
            if (!existing) return null;

            const deleted = await tx.blog.delete({
                where: { id },
            });

            await Blog.findOneAndDelete({ pgId: id });
            return deleted;
        });
    }
}

export default BlogRepository;
