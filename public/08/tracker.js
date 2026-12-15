const h = React.createElement;
class Tracker extends React.Component {
  state = { issues: [], loading: true, error: '' };

  async componentDidMount() {
    try {
      const response = await fetch('./issues.json');
      if (!response.ok) throw new Error('Issue request failed.');
      this.setState({ issues: await response.json() });
    } catch {
      this.setState({ error: 'Could not load the initial issues.' });
    } finally {
      this.setState({ loading: false });
    }
  }

  addIssue = event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = data.get('title').trim();
    if (!title) return;
    const status = data.get('status');
    this.setState(({ issues }) => ({
      issues: [...issues, { id: (issues.at(-1)?.id ?? 0) + 1, title, status }]
    }));
    form.reset();
  };

  render() {
    const { issues, loading, error } = this.state;
    return h(React.Fragment, null,
      h('h1', null, 'React Issue Tracker'),
      loading && h('p', { role: 'status' }, 'Loading issues…'),
      error && h('p', { role: 'alert' }, error),
      h('table', null,
        h('thead', null, h('tr', null, ...['ID', 'Issue', 'Status'].map(label =>
          h('th', { key: label, scope: 'col' }, label)))),
        h('tbody', null, ...issues.map(issue =>
          h('tr', { key: issue.id }, h('td', null, issue.id),
            h('td', null, issue.title), h('td', null, issue.status))))),
      h('h2', null, 'Add an issue'),
      h('form', { onSubmit: this.addIssue },
        h('label', null, 'Issue title ', h('input', { name: 'title', required: true, maxLength: 120 })),
        h('label', null, 'Status ', h('select', { name: 'status' },
          h('option', null, 'Open'), h('option', null, 'Closed'))),
        h('button', { disabled: loading }, 'Add issue')));
  }
}
ReactDOM.createRoot(document.getElementById('app')).render(h(Tracker));
