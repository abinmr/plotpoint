import type { BlogInput, IBlogRepository } from "@/repository/blog.repository";

class BlogService {
    constructor(private blogService: IBlogRepository) {}

    public async createBlog(data: BlogInput) {
        const blog = await this.blogService.create(data);
        return blog;
    }

    public async findById(id: string) {
        const user = await this.blogService.findById(id);

        if (!user) {
            throw new Error("blog not found");
        }

        return user;
    }

    public async findAllBlog() {
        const blogs = await this.blogService.findAll();
        if (!blogs) {
            throw new Error("Failed to fetch blogs");
        }

        return blogs;
    }

    public async findByTitle(title: string) {
        const blog = await this.blogService.findByTitle(title);
        if (!blog) {
            throw new Error("blog not found");
        }
        return blog;
    }

    public async updateBlog(id: string, data: BlogInput) {
        const updatedBlog = await this.blogService.update(id, data);

        if (!updatedBlog) {
            throw new Error("Failed to update blog");
        }

        return updatedBlog;
    }

    public async deleteBlog(id: string) {
        const blog = await this.blogService.delete(id);

        if (!blog) {
            throw new Error("Failed to delete blog");
        }

        return blog;
    }
}

export default BlogService;
