import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
    const posts = await getCollection('blog', ({ data }) => {
        return data.draft !== true;
    });

    const sortedPosts = posts.sort(
        (a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf()
    );

    return new Response(
        JSON.stringify(sortedPosts),
        {
            status: 200,
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );
}
