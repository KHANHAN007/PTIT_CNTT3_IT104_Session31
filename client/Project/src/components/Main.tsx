import PostList from './PostList'
import FormInput from './FormInput'
import React from 'react'
import axios from 'axios'
import ModalInput from './ModalInput'
import { useParams } from 'react-router'
import { message, Modal } from 'antd'
import '@ant-design/v5-patch-for-react-19';

export type Post = {
    id: number,
    title: string,
    author: string,
    content: string,
    image: string,
    createdAt: string,
    status: boolean
}
function Main() {
    const [posts, setPosts] = React.useState<Post[]>([]);
    const [loading, setLoading] = React.useState<boolean>(false);
    const [search, setSearch] = React.useState<string>('');
    const [filter, setFilter] = React.useState<string | undefined>(undefined);
    const params = useParams();
    const editingId = params?.id ? Number(params.id) : null;
    const editingPost = editingId ? posts.find(p => p.id === editingId) : undefined;
    const base = 'http://localhost:8080';
    const fetchPosts = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${base}/posts`);
            setPosts(res.data.map((p: any) => ({ ...p, id: Number(p.id) })));
        } catch (error) {
            console.error('Error fetching posts:', error);
        } finally {
            setLoading(false);
        }
    }
    React.useEffect(() => {
        fetchPosts();
    }, []);

    const addPost = async (payload: Partial<Post>) => {
        try {
            const res = await axios.post<Post>(`${base}/posts`, {
                ...payload,
                createdAt: new Date().toISOString(),
                status: payload.status ?? true
            });
            setPosts([...posts, res.data]);
            message.success('Thêm bài viết thành công');
        } catch (error) {
            console.error('Error adding post:', error);
            message.error('Thêm bài viết thất bại');
        }
    }

    const deletePost = async (id: number) => {
        try {
            await axios.delete(`${base}/posts/${id}`);
            setPosts(posts.filter(p => p.id !== id));
            message.success('Xoá bài viết thành công');
        } catch (error) {
            console.error('Error deleting post:', error);
            message.error('Xoá bài viết thất bại');
        }
    }

    const editPost = async (update: Post) => {
        try {
            const res = await axios.put<Post>(`${base}/posts/${update.id}`, update);
            setPosts(posts.map(p => p.id === update.id ? res.data : p));
            message.success('Cập nhật bài viết thành công');
        } catch (error) {
            console.error('Error updating post:', error);
            message.error('Cập nhật bài viết thất bại');
        }
    }

    const tonggleStatus = async (id: number) => {
        const p = posts.find(p => p.id === id);
        if (!p) return;
        const updated = { ...p, status: !p.status };
        try {
            const res = await axios.put<Post>(`${base}/posts/${id}`, updated);
            setPosts(posts.map(p => p.id === id ? res.data : p));
            message.success('Cập nhật trạng thái thành công');
        } catch (error) {
            console.error('Error updating status:', error);
            message.error('Cập nhật trạng thái thất bại');
        }
    }
    const deleteAll = async () => {
        if (posts.length === 0) {
            message.info('Không có bài viết để xoá');
            return;
        }

        Modal.confirm({
            title: 'Xác nhận',
            content: 'Bạn có chắc muốn xoá tất cả các bài viết không?',
            okText: 'Xoá',
            cancelText: 'Huỷ',
            onOk: async () => {
                const results = await Promise.allSettled(posts.map(p => axios.delete(`${base}/posts/${p.id}`)));
                const succeeded = results.filter(r => r.status === 'fulfilled').length;
                const failed = results.filter(r => r.status === 'rejected').length;
                message.success(`Xoá xong! Thành công: ${succeeded}, Thất bại: ${failed}`);
                fetchPosts();
            }
        })
    }

    const deleteCompleted = async () => {
        const completedPosts = posts.filter(p => p.status === true);
        if (completedPosts.length === 0) {
            message.info('Không có bài viết đã hoàn thành để xoá');
            return;
        }

        Modal.confirm({
            title: 'Xác nhận',
            content: 'Bạn có chắc muốn xoá các bài viết đã hoàn thành không?',
            okText: 'Xoá',
            cancelText: 'Huỷ',
            onOk: async () => {
                const results = await Promise.allSettled(
                    completedPosts.map(p => axios.delete(`${base}/posts/${p.id}`))
                );
                const succeeded = results.filter(r => r.status === 'fulfilled').length;
                const failed = results.filter(r => r.status === 'rejected').length;
                message.success(`Xoá bài viết đã hoàn thành xong! Thành công: ${succeeded}, Thất bại: ${failed}`);
                fetchPosts();
            }
        })
    }

    const filteredPosts = React.useMemo(() => {
        const q = search.trim().toLowerCase();
        return posts.filter(p => {
            if (filter === 'true' && !p.status) return false;
            if (filter === 'false' && p.status) return false;
            if (!q) return true;
            return (
                (p.title ?? '').toLowerCase().includes(q) ||
                (p.author ?? '').toLowerCase().includes(q) ||
                (p.content ?? '').toLowerCase().includes(q)
            )
        })
    }, [posts, search, filter])

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, padding: 24, boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
            <FormInput search={search} filter={filter} onSearchChange={setSearch} onFilterChange={setFilter} />
            <PostList
                posts={filteredPosts}
                loading={loading}
                onDelete={deletePost}
                onToggle={tonggleStatus}
                onDeleteCompleted={deleteCompleted}
                onDeleteAll={deleteAll}
            />
            <ModalInput onSubmit={addPost} onEdit={editPost} editingPost={editingPost} />

        </div>
    )
}

export default Main
