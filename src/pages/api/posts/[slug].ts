import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export async function getStaticPaths() {
    const posts = await getCollection('blog');
    return posts.map((post) => ({
        params: { slug: post.slug },
        props: { post },
    }));
}

export const GET: APIRoute = async ({ props }) => {
    const { post } = props;
    return new Response(
        JSON.stringify(post),
        {
            status: 200,
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );
}
