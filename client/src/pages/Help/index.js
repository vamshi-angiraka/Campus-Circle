import InfoPage from '../../components/landing/InfoPage';

export default function Help() {
  return (
    <InfoPage title="Help Center">
      <p>
        Need a hand getting started? Here are a few common questions while we build out a full
        help center.
      </p>
      <p>
        <strong>How do I create an account?</strong><br />
        Tap Create Account on the homepage and follow the steps — mobile verification, student
        details, a college ID upload, and a password.
      </p>
      <p>
        <strong>Why is my account &ldquo;pending verification&rdquo;?</strong><br />
        Every new account is reviewed after your college ID is submitted. You can browse and use
        your account while this is in progress.
      </p>
      <p>
        For anything else, reach out through the Contact page and we&apos;ll get back to you.
      </p>
    </InfoPage>
  );
}
