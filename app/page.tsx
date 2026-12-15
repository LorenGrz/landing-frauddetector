import { readContent } from '../lib/site';

export default function Home() {
  return (
    <>
      <header className="nav" dangerouslySetInnerHTML={{ __html: readContent('header.html') }} />
      <main id="top" dangerouslySetInnerHTML={{ __html: readContent('main.html') }} />
      <footer
        className="footer closing footer--dark ground-inverse"
        id="contact"
        aria-labelledby="close-h"
        dangerouslySetInnerHTML={{ __html: readContent('footer.html') }}
      />
    </>
  );
}
