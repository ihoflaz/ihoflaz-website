import ResourceManager, { type FieldDef } from '@/components/admin/ResourceManager';

const fields: FieldDef[] = [
  { name: 'slug', label: 'Slug (benzersiz)', type: 'text', half: true, placeholder: 'ornek-proje' },
  { name: 'order', label: 'Sıra', type: 'number', half: true },
  { name: 'titleTr', label: 'Başlık (TR)', type: 'text' },
  { name: 'titleEn', label: 'Başlık (EN)', type: 'text' },
  { name: 'descTr', label: 'Açıklama (TR)', type: 'textarea' },
  { name: 'descEn', label: 'Açıklama (EN)', type: 'textarea' },
  { name: 'technologies', label: 'Teknolojiler', type: 'tags', hint: 'Virgülle ayır: React, Node.js, MongoDB' },
  { name: 'githubUrl', label: 'GitHub URL', type: 'text', half: true },
  { name: 'liveUrl', label: 'Canlı URL', type: 'text', half: true },
  {
    name: 'icon',
    label: 'İkon',
    type: 'select',
    half: true,
    options: [
      'Smartphone', 'Radio', 'Bluetooth', 'Pill', 'Brain', 'Code2', 'Video', 'Shield',
      'MapPin', 'Hand', 'Bot', 'Eye', 'Coffee', 'Cpu', 'Binary', 'KeyRound', 'Lock',
      'FileText', 'PenTool', 'Code'
    ].map((v) => ({ value: v, label: v }))
  },
  {
    name: 'accent',
    label: 'Vurgu Rengi',
    type: 'select',
    half: true,
    options: ['cyan', 'violet', 'pink', 'blue', 'amber', 'emerald', 'orange', 'rose'].map(
      (v) => ({ value: v, label: v })
    )
  },
  { name: 'featured', label: 'Öne Çıkan', type: 'checkbox', half: true },
  { name: 'visible', label: 'Görünür', type: 'checkbox', half: true }
];

export default function ProjectsAdminPage() {
  return (
    <ResourceManager
      resource="projects"
      title="Projeler"
      fields={fields}
      requiredFields={['slug', 'titleTr', 'titleEn', 'descTr', 'descEn']}
      listColumns={[
        { name: 'order', label: '#' },
        { name: 'titleTr', label: 'Başlık' },
        { name: 'featured', label: 'Öne Çıkan' },
        { name: 'visible', label: 'Görünür' }
      ]}
    />
  );
}
