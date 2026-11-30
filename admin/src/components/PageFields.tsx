import { FormField, FormSection, type FieldValue } from './formFields';

export default function PageFields({ values, setValue }: {
  values: Record<string, FieldValue>;
  setValue: (name: string, value: FieldValue) => void;
}) {
  return <>
    <FormSection title="Informations de la page">
      <FormField label="Titre" name="title" value={values.title} onChange={setValue} required />
      <FormField label="Slug" name="slug" value={values.slug} onChange={setValue} placeholder="ex. a-propos" />
      <label className="form-field field-wide">
        <span>Contenu</span>
        <textarea
          value={String(values.content ?? '')}
          onChange={(event) => setValue('content', event.target.value)}
          rows={16}
        />
        <small className="image-upload-hint">
          Format Markdown : « # Titre », « ## Sous-titre », « - liste », « 1. liste numérotée », « **gras** », « [texte](https://lien) ».
        </small>
      </label>
      <label className="checkbox-field"><input type="checkbox" checked={Boolean(values.isActive)} onChange={(event) => setValue('isActive', event.target.checked)} /><span>Page publiée (visible sur le site)</span></label>
    </FormSection>
    <FormSection title="Référencement SEO">
      <FormField label="Titre SEO (metaTitle)" name="metaTitle" value={values.metaTitle} onChange={setValue} />
      <FormField label="Description SEO (metaDescription)" name="metaDescription" value={values.metaDescription} onChange={setValue} multiline />
    </FormSection>
  </>;
}
