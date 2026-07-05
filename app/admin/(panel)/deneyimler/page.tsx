import ResourceManager, { type FieldDef } from '@/components/admin/ResourceManager';

const fields: FieldDef[] = [
  { name: 'titleTr', label: 'Unvan (TR)', type: 'text', half: true },
  { name: 'titleEn', label: 'Unvan (EN)', type: 'text', half: true },
  { name: 'company', label: 'Şirket / Kurum', type: 'text', half: true },
  { name: 'order', label: 'Sıra', type: 'number', half: true },
  { name: 'dateTr', label: 'Tarih (TR)', type: 'text', half: true, placeholder: '02.2025 – Günümüz' },
  { name: 'dateEn', label: 'Tarih (EN)', type: 'text', half: true, placeholder: '02.2025 – Present' },
  { name: 'descTr', label: 'Açıklama (TR)', type: 'textarea' },
  { name: 'descEn', label: 'Açıklama (EN)', type: 'textarea' },
  { name: 'technologies', label: 'Teknolojiler', type: 'tags', hint: 'Virgülle ayır' },
  { name: 'visible', label: 'Görünür', type: 'checkbox', half: true }
];

export default function ExperiencesAdminPage() {
  return (
    <ResourceManager
      resource="experiences"
      title="Deneyimler"
      fields={fields}
      requiredFields={['titleTr', 'titleEn', 'company', 'dateTr', 'dateEn', 'descTr', 'descEn']}
      listColumns={[
        { name: 'order', label: '#' },
        { name: 'titleTr', label: 'Unvan' },
        { name: 'company', label: 'Şirket' },
        { name: 'dateTr', label: 'Tarih' },
        { name: 'visible', label: 'Görünür' }
      ]}
    />
  );
}
