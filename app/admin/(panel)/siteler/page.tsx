import ResourceManager, { type FieldDef } from '@/components/admin/ResourceManager';

const fields: FieldDef[] = [
  { name: 'url', label: 'Alan Adı', type: 'text', half: true, placeholder: 'ornek.com' },
  { name: 'label', label: 'Etiket (opsiyonel)', type: 'text', half: true },
  { name: 'order', label: 'Sıra', type: 'number', half: true },
  { name: 'visible', label: 'Görünür', type: 'checkbox', half: true }
];

export default function WebsitesAdminPage() {
  return (
    <ResourceManager
      resource="websites"
      title="Yayındaki Siteler"
      fields={fields}
      requiredFields={['url']}
      listColumns={[
        { name: 'order', label: '#' },
        { name: 'url', label: 'Alan Adı' },
        { name: 'label', label: 'Etiket' },
        { name: 'visible', label: 'Görünür' }
      ]}
    />
  );
}
