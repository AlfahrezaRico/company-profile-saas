import React, { useEffect, useMemo, useState } from "react";
import {
  Table,
  Button,
  Space,
  Typography,
  Card,
  Modal,
  Form,
  Input,
  Switch,
  Upload,
  message,
  Popconfirm,
  Tooltip,
  InputNumber,
  Select,
  Image,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
  ReloadOutlined,
  PictureOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
} from "@ant-design/icons";
import { API_BASE_URL } from "../../config/api";
import { authHeaders } from "../../utils/auth-headers";

const { Title, Text } = Typography;

const SERVICE_OPTIONS = [
  "Konsultasi IT",
  "Manpower Outsourcing",
  "BPO",
  "Produk Internal",
];

interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  client: string;
  year: number | null;
  service: string;
  summary: string;
  body: string | null;
  coverUrl: string | null;
  galleryUrls: string[];
  linkUrl: string | null;
  isVisible: boolean;
  orderIndex: number;
  createdAt?: string;
  updatedAt?: string;
}

const API_BASE = `${API_BASE_URL}/api`;

export const PortfolioPage: React.FC = () => {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PortfolioItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [coverUploading, setCoverUploading] = useState(false);
  const [galleryUploading, setGalleryUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [coverUrl, setCoverUrl] = useState<string>("");
  const [galleryUrls, setGalleryUrls] = useState<string[]>([]);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const [form] = Form.useForm();

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/portfolio/admin/all`, {
        headers: authHeaders(),
      });
      if (res.ok) {
        setItems(await res.json());
      } else {
        message.error("Gagal memuat daftar portofolio");
      }
    } catch (err) {
      console.error(err);
      message.error("Koneksi ke backend API terputus");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      [item.title, item.client, item.service, String(item.year ?? "")]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [items, search]);

  const openAdd = () => {
    setEditing(null);
    setCoverUrl("");
    setGalleryUrls([]);
    form.resetFields();
    form.setFieldsValue({ isVisible: true, service: SERVICE_OPTIONS[0] });
    setModalOpen(true);
  };

  const openEdit = (item: PortfolioItem) => {
    setEditing(item);
    setCoverUrl(item.coverUrl || "");
    setGalleryUrls(item.galleryUrls || []);
    form.resetFields();
    form.setFieldsValue({
      title: item.title,
      client: item.client,
      year: item.year ?? undefined,
      service: item.service,
      summary: item.summary,
      body: item.body || "",
      linkUrl: item.linkUrl || "",
      isVisible: item.isVisible,
      orderIndex: item.orderIndex,
    });
    setModalOpen(true);
  };

  const uploadFile = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${API_BASE}/upload`, {
      method: "POST",
      headers: authHeaders(),
      body: formData,
    });
    if (!res.ok) throw new Error("Gagal mengunggah foto");
    const data = await res.json();
    return data.url as string;
  };

  const handleUploadCover = async (file: File) => {
    setCoverUploading(true);
    try {
      const url = await uploadFile(file);
      setCoverUrl(url);
      message.success("Foto utama berhasil diunggah");
    } catch (err: any) {
      message.error(err.message || "Gagal mengunggah foto");
    } finally {
      setCoverUploading(false);
    }
    return false;
  };

  const handleUploadGallery = async (file: File) => {
    setGalleryUploading(true);
    try {
      const url = await uploadFile(file);
      setGalleryUrls((prev) => [...prev, url]);
      message.success("Foto tambahan berhasil diunggah");
    } catch (err: any) {
      message.error(err.message || "Gagal mengunggah foto");
    } finally {
      setGalleryUploading(false);
    }
    return false;
  };

  const handleSave = async () => {
    let values: any;
    try {
      values = await form.validateFields();
    } catch {
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...values,
        coverUrl: coverUrl || null,
        galleryUrls,
      };
      const res = await fetch(
        editing ? `${API_BASE}/portfolio/${editing.id}` : `${API_BASE}/portfolio`,
        {
          method: editing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json", ...authHeaders() },
          body: JSON.stringify(payload),
        },
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Gagal menyimpan proyek");
      }
      message.success(editing ? "Proyek diperbarui" : "Proyek ditambahkan");
      setModalOpen(false);
      await fetchItems();
    } catch (err: any) {
      message.error(err.message || "Gagal menyimpan proyek");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: PortfolioItem) => {
    try {
      const res = await fetch(`${API_BASE}/portfolio/${item.id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (!res.ok) throw new Error("Gagal menghapus proyek");
      message.success("Proyek dihapus");
      await fetchItems();
    } catch (err: any) {
      message.error(err.message || "Gagal menghapus proyek");
    }
  };

  const handleToggle = async (item: PortfolioItem, isVisible: boolean) => {
    setTogglingId(item.id);
    try {
      const res = await fetch(`${API_BASE}/portfolio/${item.id}/visibility`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ isVisible }),
      });
      if (!res.ok) throw new Error("Gagal mengubah status tampil");
      setItems((prev) =>
        prev.map((row) => (row.id === item.id ? { ...row, isVisible } : row)),
      );
      message.success(
        isVisible
          ? "Proyek ditampilkan di website"
          : "Proyek disembunyikan dari website",
      );
    } catch (err: any) {
      message.error(err.message || "Gagal mengubah status tampil");
    } finally {
      setTogglingId(null);
    }
  };

  const columns = [
    {
      title: "No",
      width: 60,
      render: (_: any, __: PortfolioItem, index: number) => index + 1,
    },
    {
      title: "Foto",
      dataIndex: "coverUrl",
      width: 96,
      render: (url: string | null) =>
        url ? (
          <Image src={url} alt="" width={64} height={44} style={{ objectFit: "cover", borderRadius: 6 }} />
        ) : (
          <div
            style={{
              width: 64,
              height: 44,
              borderRadius: 6,
              border: "1px dashed #d9d9d9",
              background: "#fafafa",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10,
              color: "#bfbfbf",
            }}
          >
            Belum ada
          </div>
        ),
    },
    {
      title: "Nama Proyek",
      dataIndex: "title",
      render: (title: string, row: PortfolioItem) => (
        <div>
          <div style={{ fontWeight: 600 }}>{title}</div>
          <Text type="secondary" style={{ fontSize: 12 }}>
            /portofolio/{row.slug}
          </Text>
        </div>
      ),
    },
    { title: "Klien", dataIndex: "client", width: 200 },
    {
      title: "Tahun",
      dataIndex: "year",
      width: 90,
      render: (year: number | null) => year ?? "-",
    },
    { title: "Layanan", dataIndex: "service", width: 190 },
    {
      title: "Tampil",
      dataIndex: "isVisible",
      width: 100,
      render: (isVisible: boolean, row: PortfolioItem) => (
        <Tooltip title={isVisible ? "Tampil di website" : "Disembunyikan"}>
          <Switch
            checked={isVisible}
            loading={togglingId === row.id}
            onChange={(checked) => handleToggle(row, checked)}
            checkedChildren={<EyeOutlined />}
            unCheckedChildren={<EyeInvisibleOutlined />}
          />
        </Tooltip>
      ),
    },
    {
      title: "Aksi",
      width: 150,
      render: (_: any, row: PortfolioItem) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => openEdit(row)}>
            Ubah
          </Button>
          <Popconfirm
            title="Hapus proyek ini?"
            description="Proyek akan dihapus permanen dari website."
            okText="Hapus"
            cancelText="Batal"
            okButtonProps={{ danger: true }}
            onConfirm={() => handleDelete(row)}
          >
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>
              Hapus
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const visibleCount = items.filter((item) => item.isVisible).length;

  return (
    <Card>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div>
          <Title level={4} style={{ marginBottom: 4 }}>
            Portofolio Proyek
          </Title>
          <Text type="secondary">
            Proyek yang tampil di bagian Portofolio pada website. Yang dimatikan tidak muncul di website.
          </Text>
        </div>
        <Space>
          <Button icon={<ReloadOutlined />} onClick={fetchItems}>
            Muat ulang
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={openAdd}>
            Tambah Proyek
          </Button>
        </Space>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          margin: "20px 0 16px",
          flexWrap: "wrap",
        }}
      >
        <Input.Search
          allowClear
          placeholder="Cari nama proyek, klien, atau layanan"
          style={{ maxWidth: 360 }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Text type="secondary">
          {items.length} proyek &middot; {visibleCount} tampil, {items.length - visibleCount} disembunyikan
        </Text>
      </div>

      <Table
        rowKey="id"
        loading={loading}
        columns={columns as any}
        dataSource={filtered}
        pagination={{ pageSize: 10, showSizeChanger: false }}
        scroll={{ x: 900 }}
      />

      <Modal
        open={modalOpen}
        title={editing ? "Ubah Proyek" : "Tambah Proyek"}
        onCancel={() => setModalOpen(false)}
        onOk={handleSave}
        okText="Simpan"
        cancelText="Batal"
        confirmLoading={saving}
        width={760}
        destroyOnClose
      >
        <Form form={form} layout="vertical" preserve={false}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Form.Item
              name="title"
              label="Nama proyek"
              rules={[{ required: true, message: "Nama proyek wajib diisi" }]}
            >
              <Input placeholder="Contoh: Website Resmi Komunitas" maxLength={200} />
            </Form.Item>
            <Form.Item
              name="client"
              label="Klien"
              rules={[{ required: true, message: "Nama klien wajib diisi" }]}
            >
              <Input placeholder="Contoh: PT Contoh Sejahtera" maxLength={200} />
            </Form.Item>
            <Form.Item name="year" label="Tahun">
              <InputNumber min={1900} max={2100} style={{ width: "100%" }} placeholder="2026" />
            </Form.Item>
            <Form.Item name="service" label="Jenis layanan">
              <Select
                options={SERVICE_OPTIONS.map((value) => ({ value, label: value }))}
                placeholder="Pilih jenis layanan"
              />
            </Form.Item>
          </div>

          <Form.Item
            name="summary"
            label="Deskripsi singkat"
            rules={[{ required: true, message: "Deskripsi singkat wajib diisi" }]}
            extra="Dua sampai tiga kalimat. Muncul di kartu portofolio dan di halaman detail."
          >
            <Input.TextArea rows={3} maxLength={500} showCount />
          </Form.Item>

          <Form.Item
            name="body"
            label="Deskripsi lengkap (opsional)"
            extra="Kalau diisi, dipakai sebagai isi halaman detail. Kalau kosong, halaman detail memakai deskripsi singkat."
          >
            <Input.TextArea rows={4} />
          </Form.Item>

          <Form.Item label="Foto utama">
            <Space align="start" wrap>
              {coverUrl ? (
                <div style={{ position: "relative" }}>
                  <Image src={coverUrl} alt="" width={150} height={96} style={{ objectFit: "cover", borderRadius: 8 }} />
                  <Button
                    size="small"
                    danger
                    style={{ marginTop: 6, width: 150 }}
                    onClick={() => setCoverUrl("")}
                  >
                    Hapus foto
                  </Button>
                </div>
              ) : (
                <div
                  style={{
                    width: 150,
                    height: 96,
                    borderRadius: 8,
                    border: "1px dashed #d9d9d9",
                    background: "#fafafa",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#bfbfbf",
                    flexDirection: "column",
                    gap: 4,
                  }}
                >
                  <PictureOutlined />
                  <span style={{ fontSize: 11 }}>Belum ada foto</span>
                </div>
              )}
              <Upload
                accept="image/*"
                showUploadList={false}
                beforeUpload={handleUploadCover}
              >
                <Button icon={<UploadOutlined />} loading={coverUploading}>
                  Unggah foto utama
                </Button>
              </Upload>
            </Space>
          </Form.Item>

          <Form.Item label="Foto tambahan" extra="Tampil sebagai galeri di halaman detail.">
            <Space wrap>
              {galleryUrls.map((url, index) => (
                <div key={`${url}-${index}`} style={{ position: "relative" }}>
                  <Image src={url} alt="" width={110} height={72} style={{ objectFit: "cover", borderRadius: 6 }} />
                  <Button
                    size="small"
                    danger
                    block
                    style={{ marginTop: 4 }}
                    onClick={() => setGalleryUrls((prev) => prev.filter((_, i) => i !== index))}
                  >
                    Hapus
                  </Button>
                </div>
              ))}
              <Upload accept="image/*" showUploadList={false} beforeUpload={handleUploadGallery} multiple>
                <Button icon={<UploadOutlined />} loading={galleryUploading}>
                  Tambah foto
                </Button>
              </Upload>
            </Space>
          </Form.Item>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Form.Item
              name="linkUrl"
              label="Tautan proyek (opsional)"
              rules={[
                {
                  validator: async (_, value) => {
                    if (!value) return;
                    if (!/^https?:\/\//i.test(String(value).trim())) {
                      throw new Error("Tautan harus diawali http:// atau https://");
                    }
                  },
                },
              ]}
              extra="Kalau kosong, tombol Buka Website tidak muncul di website."
            >
              <Input placeholder="https://contoh.co.id" />
            </Form.Item>
            <Form.Item name="isVisible" label="Tampilkan di website" valuePropName="checked">
              <Switch checkedChildren="Tampil" unCheckedChildren="Disembunyikan" />
            </Form.Item>
          </div>

          <Form.Item name="orderIndex" label="Urutan tampil" extra="Angka kecil tampil lebih dulu.">
            <InputNumber min={0} max={999} style={{ width: "100%" }} placeholder="0" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};
