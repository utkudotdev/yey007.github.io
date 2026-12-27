import { z, defineCollection, type ImageFunction } from "astro:content";

const projectSchema = ({ image }: { image: ImageFunction }) =>
    z.object({
        title: z.string(),
        link: z.string().url().optional(),
        image: image(),
        imageAlt: z.string(),
        mainImage: image().optional(),
        mainImageAlt: z.string().optional(),
        order: z.number(),
        imageStyle: z.string().optional(),
    });

const projectsCollection = defineCollection({
    type: "content",
    schema: projectSchema,
});

const researchCollection = defineCollection({
    type: "content",
    schema: projectSchema,
});

export const collections = {
    projects: projectsCollection,
    research: researchCollection,
};
