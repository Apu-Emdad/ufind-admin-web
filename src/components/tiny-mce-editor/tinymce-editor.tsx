import React, { useRef } from 'react';
import { useSelector } from 'react-redux';
import { Editor } from '@tinymce/tinymce-react';
import { Flmngr } from 'flmngr';

import { EnvConf as environment } from 'src/environments/index';
import { RootState } from 'src/redux';

interface Props {
  onChange: any;
  content?: string;
}

const TinymceEditor: React.FC<Props> = ({ onChange, content }) => {
  const editorRef: any = useRef(null);
  const auth_token = useSelector((state: RootState) => state.auth.token);

  return (
    <>
      <div style={{ height: '8px' }} />
      <Editor
        onInit={(_evt, editor) => (editorRef.current = editor)}
        tinymceScriptSrc="/tinymce/tinymce.min.js"
        initialValue={content}
        onEditorChange={onChange}
        init={{
          menubar: true,
          min_height: 300,
          relative_urls: false,
          image_dimensions: false,
          inline_styles: true,
          table_default_attributes: {
            class: 'table table-bordered',
          },
          admin_base_url: `${environment.config.HostUrl}/admin/api/v1`,
          auth_token: auth_token,
          table_use_colgroups: true,
          table_style_by_css: false,
          image_class_list: [
            {
              title: 'None',
              value: '',
            },
            {
              title: 'Fluid',
              value: 'img-fluid',
            },
            {
              title: 'Width 100%',
              value: 'w-100',
            },
            {
              title: 'Thumbnail',
              value: 'img-thumbnail',
            },
            {
              title: 'Rounded',
              value: 'rounded',
            },
            {
              title: 'Circle',
              value: 'rounded-circle ',
            },
            {
              title: 'Fluid-Thumbnail',
              value: 'img-fluid img-thumbnail',
            },
            {
              title: 'Fluid-Circle',
              value: 'img-fluid rounded-circle',
            },
            {
              title: 'Fluid-Rounded',
              value: 'img-fluid rounded',
            },
          ],
          table_class_list: [
            {
              title: 'None',
              value: 'table',
            },
            {
              title: 'Table Striped',
              value: 'table table-striped',
            },
            {
              title: 'Table borders',
              value: 'table table-bordered',
            },
            {
              title: 'Table Striped Hover',
              value: 'table table-striped table-hover',
            },
            {
              title: 'Table borders Hover',
              value: 'table table-bordered table-hover',
            },
            {
              title: 'Acess table',
              value: 'acess-table-1',
            },
          ],
          external_plugins: {},
          theme: 'silver',
          schema: 'html5',
          noneditable_noneditable_class: 'fa',
          extended_valid_elements: 'span[class|style]',
          content_css: [
            '/bootstrap.min.css',
            'https://netdna.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css',
            // eslint-disable-next-line no-constant-condition
            environment.production == true ? '/css/style.css' : '',
          ],
          plugins: [
            'noneditable emoticons pagebreak',
            'advlist autolink autosave lists link image charmap print preview hr anchor pagebreak',
            'searchreplace wordcount visualblocks visualchars code fullscreen',
            'insertdatetime media nonbreaking save table directionality vuetify2grid custombutton editordraft pageembed',
            'emoticons template paste textpattern',
          ],
          toolbar:
            'bootstrap restoreraft insertfile undo redo | styleselect | bold italic | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent image media link | vuetify2grid custombutton editordraft  emoticons pageembed',
          content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
          file_picker_callback: function (callback: any) {
            Flmngr.open({
              apiKey: 'FLMNFLMN',
              urlFileManager: `${environment.config.HostUrl}/api/v1/storage`,
              urlFiles: `${environment.config.HostUrl}/api/v1/storage`,
              isMultiple: true,
              // acceptExtensions: ['png', 'jpeg', 'jpg', 'webp', 'gif'],
              onFinish: (files: any) => {
                const file = files[0];
                const img: any = new Image();
                img.src = file.url;
                callback(file.url, {
                  alt: file.name,
                });
              },
            });
          },
        }}
      />
      <div style={{ height: '16px' }} />
    </>
  );
};

export default TinymceEditor;
