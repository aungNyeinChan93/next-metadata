import { MetadataRoute } from "next";


export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: 'http://localhost:3000',
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1
        },
        {
            url: 'http://localhost:3000/recipes',
            lastModified: new Date(),
            changeFrequency: 'always',
            priority: 0.8
        },
    ]
}