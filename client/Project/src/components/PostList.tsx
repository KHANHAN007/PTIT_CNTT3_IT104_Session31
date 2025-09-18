import type { Post } from './Main'
import type { ColumnsType } from 'antd/es/table'
import { Button, Popconfirm, Table, Tag, Space } from 'antd'
import { useNavigate } from 'react-router-dom'

type Props = {
  posts: Post[]
  loading?: boolean
  onDelete?: (id: number) => void
  onEdit?: (post: Post) => void
  onToggle?: (id: number) => void
  onDeleteCompleted?: () => void
  onDeleteAll?: () => void
}

function PostList({ posts, loading = false, onDelete, onToggle, onDeleteCompleted, onDeleteAll }: Props) {
  const navigate = useNavigate()

  const columns: ColumnsType<Post> = [
    { title: "STT", width: 60, render: (_: any, __: Post, index: number) => index + 1 },
    { title: "Tiêu đề", dataIndex: "title", key: "title" },
    {
      title: "Hình ảnh",
      dataIndex: "image",
      key: "image",
      render: (src: string) =>
        src ? (
          <img
            src={src}
            alt="post"
            width={40}
            height={40}
            style={{ objectFit: 'cover', borderRadius: '50%' }}
          />
        ) : null
    },
    {
      title: "Ngày viết",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (val: string) => {
        if (!val) return ''
        try {
          const d = new Date(val)
          return isNaN(d.getTime()) ? val : d.toLocaleDateString('vi-VN')
        } catch {
          return val
        }
      }
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (_: any, record: Post) => {
        const color = record.status ? 'green' : 'default'
        return <Tag color={color}>{record.status ? 'Đã xuất bản' : 'Chưa xuất bản'}</Tag>
      }
    },
    {
      title: "Chức năng",
      key: "action",
      render: (_: any, record: Post) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <Button
            onClick={() => onToggle?.(record.id)}
            type="default"
            style={{ backgroundColor: '#FAAD14', borderColor: '#FAAD14', color: '#fff' }}
          >
            {record.status ? 'Hủy chặn' : 'Chặn'}
          </Button>

          <Button
            onClick={() => navigate(`/posts/${record.id}/edit`)}
            type="default"
            style={{ backgroundColor: '#FFF7E6', border: '1px solid #FFA940', color: '#D46B08' }}
          >
            Sửa
          </Button>

          <Popconfirm
            title="Bạn có chắc chắn muốn xóa bài viết này?"
            onConfirm={() => onDelete?.(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button type="default" style={{ backgroundColor: '#FFF2F0', border: '1px solid #FFCCC7', color: '#FF4D4F' }}>
              Xóa
            </Button>
          </Popconfirm>
        </div>
      )
    }
  ]

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Popconfirm
          title="Xóa các bài viết đã xuất bản?"
          onConfirm={() => onDeleteCompleted?.()}
          okText="Có"
          cancelText="Không"
        >
          <Button danger> Xóa bài viết hoàn thành </Button>
        </Popconfirm>

        <Popconfirm
          title="Xóa tất cả bài viết?"
          onConfirm={() => onDeleteAll?.()}
          okText="Có"
          cancelText="Không"
        >
          <Button danger> Xóa tất cả </Button>
        </Popconfirm>
      </Space>

      <Table
        columns={columns}
        dataSource={posts}
        rowKey="id"
        pagination={false}
        bordered
        loading={loading}
      />
    </div>
  )
}

export default PostList