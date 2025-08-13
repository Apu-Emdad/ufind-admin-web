(function () {
  tinymce.PluginManager.add('editordraft', editorDraftPlugin);

  function editorDraftPlugin(editor, url) {
    const base_url = editor.getParam('admin_base_url');
    const auth_token = editor.getParam('auth_token');
    editor.ui.registry.addToggleButton('editordraft', {
      text: '',
      icon: 'copy',
      tooltip: 'Copy Components',
      onAction: editorDraft,
    });

    function editorDraft() {
      this;
      $.ajax({
        headers: {
          Authorization: `Bearer ${auth_token}`,
        },
        method: 'GET',
        url: `${base_url}/cms/page`,
        success: function (res) {
          if (res.data) {
            try {
              const items = res.data.map((r) => {
                return { text: r.name, value: r.description };
              });

              editor.windowManager.open({
                title: 'Save Content List',
                body: {
                  type: 'panel',
                  items: [
                    {
                      type: 'selectbox',
                      name: 'component',
                      label: 'UI Components',
                      items: items,
                      flex: true,
                    },
                  ],
                },
                onSubmit: function (api) {
                  var component = api.getData().component;
                  editor.insertContent(component);
                  // close the dialog
                  api.close();
                },
                buttons: [
                  {
                    text: 'Close',
                    type: 'cancel',
                    onclick: 'close',
                  },
                  {
                    text: 'Insert',
                    type: 'submit',
                    primary: true,
                    enabled: false,
                  },
                ],
              });
            } catch (error) {
              editor.notificationManager.open({
                text: error,
                type: 'error',
              });
            }
          }
        },
        error: function (err) {
          editor.notificationManager.open({
            text: err.responseJSON.message,
            type: 'error',
          });
        },
      });
    }
  }
})();
