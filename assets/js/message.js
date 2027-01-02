(() => {
  const form = document.querySelector('form');
  const list = document.getElementById('messages');
  const messages = demo.get('messages',[]);
  form.elements.author.value = demo.member()?.name || '';
  function render() {
    list.replaceChildren();
    if (!messages.length) list.textContent = '目前沒有留言。';
    for (const message of messages) {
      const post = document.createElement('article');
      for (const [tag,value] of [['strong',message.author],['small','　'+message.date],['p',message.content]]) {
        const el = document.createElement(tag);
        el.textContent = value;
        post.append(el);
      }
      list.append(post,document.createElement('hr'));
    }
  }
  form.onsubmit = event => {
    event.preventDefault();
    const author = form.elements.author.value.trim();
    const content = form.elements.content.value.trim();
    if (!author || !content) return demo.notice('main section','請輸入留言者及留言內容（最多 1000 字）。','notice');
    messages.unshift({author,content,date:demo.date()});
    demo.set('messages',messages);
    form.elements.content.value = '';
    demo.notice('main section','留言已送出。','notice');
    render();
  };
  render();
})();