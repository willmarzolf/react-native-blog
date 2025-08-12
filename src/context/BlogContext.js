import createDataContext from "./createDataContext";
import jsonServer from "../api/jsonServer";

const blogReducer = (state, action) => {
    switch(action.type) {
        case 'get_blogposts':
            return action.payload
        case 'delete_blogpost':
            return state.filter(blogPost => blogPost.id !== action.payload)
        case 'update_blogpost':
            return state.map((blogPost) => {
                return blogPost.id === action.payload.id 
                    ? action.payload
                    : blogPost
            })
        default:
            return state
    }
}

const getBlogPosts = (dispatch) => {
    return async () => {
        try {
            const response = await jsonServer.get('/blogposts')

            dispatch({ type: 'get_blogposts', payload: response.data })
        } catch(error) {
            console.log(error)
        }
    }
}

const addBlogPost = () => {
    return async (title, content, callback) => {
        try {
            await jsonServer.post('/blogposts', { title, content })

            if(callback) {
                callback()
            }
        } catch(error) {
            console.log(error)
        }
    }
}

const deleteBlogPost = (dispatch) => {
    return async (id) => {
        try {
            await jsonServer.delete(`/blogposts/${id}`)

            dispatch({ type: 'delete_blogpost', payload: id })
        } catch(error) {
            console.log(error)
        }
    }
}

const updateBlogPost = (dispatch) => {
    return async (id, title, content, callback) => {
        try {
            await jsonServer.put(`/blogposts/${id}`, { title, content })

            dispatch({ 
                type: 'update_blogpost', 
                payload: { id, title, content } 
            })
            if(callback) {
                callback()
            }
        } catch(error) {
            console.log(error)
        }
    }
}

export const { Context, Provider } = createDataContext(
    blogReducer, 
    { getBlogPosts, addBlogPost, deleteBlogPost, updateBlogPost }, 
    []
)