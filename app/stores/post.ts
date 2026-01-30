import {defineStore} from "pinia";

export const usePostStore = defineStore('postStore',  {
    state: () => ({
        posts: [],
        post: {
            id: '',
            title: '',
            content: ''
        }
    })
})