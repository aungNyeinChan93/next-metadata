import { MetadataRoute } from "next";


export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: ['/', '/recipes/'],
                disallow: ['/info'],
            }
        ],
        sitemap: `http://localhost:3000/sitemap.xml`
    }
}