import { Button, Form, Input, Select, Space } from 'antd'
import { useNavigate } from 'react-router-dom'

type Props = {
  search?: string
  filter?: string | undefined
  onSearchChange?: (val: string) => void
  onFilterChange?: (val: string | undefined) => void
}

function FormInput({ search = '', filter, onSearchChange, onFilterChange }: Props) {
  const navigate = useNavigate()

  return (
    <Form layout='inline' style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} >
      <Space>
        <Form.Item>
          <Input value={search} onChange={e => onSearchChange?.(e.target.value)} placeholder="Nhập từ khoá tìm kiếm" />
        </Form.Item>
        <Form.Item>
          <Select
            value={filter}
            onChange={val => onFilterChange?.(val)}
            allowClear
            style={{ width: 180 }}
            placeholder="Lọc bài viết"
          >
            <Select.Option value={undefined}>Tất cả</Select.Option>
            <Select.Option value="true">Đã xuất bản</Select.Option>
            <Select.Option value="false">Chưa xuất bản</Select.Option>
          </Select>
        </Form.Item>
      </Space>
      <Form.Item>
        <Button type='primary' onClick={() => navigate('/posts/new')}>Thêm mới bài viết</Button>
      </Form.Item>
    </Form>
  )
}

export default FormInput
