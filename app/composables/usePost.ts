import type Post from "../interfaces/Post";

export const usePost = () => {

    const route = useRoute()

    const posts = useState<Post[]>('posts', () => [])
    const post = useState<Post>('post', (): Post => {
        return {
            id: '',
            title: '',
            content: ''
        }
    })

    const getPosts = async () => {
        const {data} = await useFetch<Post[]>('http://localhost:3001/posts')
        posts.value = data.value ? data.value : []
        return posts
    }

    const getPost = async () => {
        const {data} = await useFetch<Post>(`http://localhost:3001/posts/${route.params.id}`)
        post.value = data.value ? data.value : post.value
        return post
    }

    const createPost = async (post: Post) => {
        await $fetch<Post[]>('http://localhost:3001/posts', {
            method: 'POST',
            body: post
        })
        Object.assign(post, {
            title: '',
            content: ''
        })
    }

    const updatePost = async () => {
        await $fetch<Post[]>(`http://localhost:3001/posts/${route.params.id}`, {
            method: 'PATCH',
            body: post.value
        })
    }


    const deletePost = async (post: Post) => {
        await $fetch<Post[]>(`http://localhost:3001/posts/${post.id}`, {
            method: 'DELETE',
        })
        posts.value = posts.value.filter(postItem => postItem !== post)
    }

    return {
        getPost,
        getPosts,
        createPost,
        updatePost,
        deletePost
    }
}
