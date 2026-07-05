import ResourceManager, { type FieldDef } from '@/components/admin/ResourceManager';

const fields: FieldDef[] = [
  { name: 'name', label: 'Yetenek Adı', type: 'text', half: true },
  {
    name: 'category',
    label: 'Kategori',
    type: 'select',
    half: true,
    options: [
      { value: 'frontend', label: 'Frontend' },
      { value: 'backend', label: 'Backend' },
      { value: 'mobile', label: 'Mobil' },
      { value: 'database', label: 'Veritabanı' },
      { value: 'tools', label: 'Araçlar & DevOps' },
      { value: 'ai', label: 'Yapay Zeka & Gömülü' }
    ]
  },
  { name: 'order', label: 'Sıra', type: 'number', half: true },
  { name: 'visible', label: 'Görünür', type: 'checkbox', half: true }
];

export default function SkillsAdminPage() {
  return (
    <ResourceManager
      resource="skills"
      title="Yetenekler"
      fields={fields}
      requiredFields={['name', 'category']}
      listColumns={[
        { name: 'order', label: '#' },
        { name: 'name', label: 'Ad' },
        { name: 'category', label: 'Kategori' },
        { name: 'visible', label: 'Görünür' }
      ]}
    />
  );
}
