import React from 'react'
import { Modal, Form, Input, Button, Space } from 'antd'
import { useLocation, useNavigate } from 'react-router-dom'

type Props = {
  onSubmit?: (payload: any) => Promise<void> | void
  onEdit?: (payload: any) => Promise<void> | void
  editingPost?: any
}

export default function ModalInput({ onSubmit, onEdit, editingPost }: Props) {
  const location = useLocation()
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [content, setContent] = React.useState('')

  const isAdd = location.pathname === '/posts/new'
  const isEdit = !!editingPost 
  const open = isAdd || isEdit
  React.useEffect(() => {
    if (editingPost) {
      form.setFieldsValue({
        title: editingPost.title,
        image: editingPost.image,
      })
      setContent(editingPost.content ?? '')
    } else {
      form.resetFields()
      setContent('')
    }
  }, [editingPost, form])

  const handleOk = async () => {
    try {
      const values = await form.validateFields()
      const payload = {
        ...values,
        content,
        createdAt: editingPost?.createdAt ?? new Date().toISOString(),
        status: editingPost?.status ?? true,
        id: editingPost?.id
      }
      if (isEdit && onEdit) {
        await onEdit(payload)
      } else if (isAdd && onSubmit) {
        await onSubmit(payload)
      }
      form.resetFields()
      setContent('')
      navigate('/list-post') 
    } catch (err) {
      console.error(err)
    }
  }

  const handleCancel = () => {
    form.resetFields()
    setContent('')
    navigate('/list-post')
  }

  return (
    <Modal
      title={isEdit ? 'Cập nhật bài viết' : 'Thêm mới bài viết'}
      open={open}
      onCancel={handleCancel}
      onOk={handleOk}
      destroyOnClose
      okText={isEdit ? 'Cập nhật' : 'Xuất bản'}
      cancelText="Hủy"
    >
      <Form form={form} layout="vertical">
        <Form.Item name="title" label="Tên bài viết" rules={[{ required: true, message: 'Nhập tiêu đề' }]}>
          <Input />
        </Form.Item>

        <Form.Item name="image" label="Hình ảnh">
          <Input placeholder="URL ảnh" />
        </Form.Item>

        <Form.Item label="Nội dung">
          <Input.TextArea rows={8} value={content} onChange={e => setContent(e.target.value)} placeholder="Nhập nội dung" />
        </Form.Item>

        <Space style={{ marginTop: 12 }}>
          <Button onClick={() => { form.resetFields(); setContent('') }}>Làm mới</Button>
        </Space>
      </Form>
    </Modal>
  )
}