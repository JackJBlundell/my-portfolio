import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import {
  IRL_STATS_CONTACT_EMAIL as CONTACT_EMAIL,
  IRL_STATS_DELETE_PATH,
  IRL_STATS_LOGO as LOGO,
  IRL_STATS_PRIVACY_PATH,
} from '../../data/irlstats';
import IrlStatsLayout from './IrlStatsLayout';

const LAST_UPDATED = '20 November 2026';

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

// Linked from the App Store / Google Play listings as the app's privacy policy URL.
const IrlStatsPrivacy: React.FC = () => (
  <IrlStatsLayout title="Privacy Policy" subtitle={`Last updated: ${LAST_UPDATED}`}>
    <SEO
      title="IRL Stats Privacy Policy"
      description="How the IRL Stats fitness app collects, uses and protects your information, and how to delete your account."
      url={IRL_STATS_PRIVACY_PATH}
      image={LOGO}
      imageAlt="IRL Stats app icon"
      imageWidth={512}
      imageHeight={512}
    />

    <p>
      IRL Stats (“the app”, “we”, “us”) is a fitness app that turns your real-life workouts
      into levelled stats: Strength, Cardio and Focus. This policy explains what information
      the app collects, why, where it is stored, and the choices you have.
    </p>
    <p>
      The app is provided by <strong>Blundell Technologies</strong> (“the controller”).
      Contact: <Mail />.
    </p>

    <section className="irl-summary">
      <h2>The short version</h2>
      <ul>
        <li>
          We collect only what the app needs to work: your account, your workout progress,
          the times and places you choose, and what’s needed to send your workout reminders.
        </li>
        <li>
          <strong>We don’t track you.</strong> No advertising, no analytics, no selling or
          sharing your data with advertisers or data brokers.
        </li>
        <li>
          <strong>We don’t record where you go.</strong> Your phone checks on-device whether
          you’ve arrived at or left the gym or focus spot you chose. We only store the place you
          picked and the time you arrived there.
        </li>
        <li>
          <strong>Your profile photo never leaves your phone.</strong>
        </li>
        <li>
          You can <strong>delete your account and all your data in the app</strong>, at any
          time.
        </li>
      </ul>
    </section>

    <h2>1. Information we collect</h2>

    <h3>Account information</h3>
    <ul>
      <li>
        <strong>Email address and password</strong>: used to create your account and sign you
        in. Passwords are handled by our authentication provider (Firebase Authentication) and
        stored only in hashed form. We never see your password.
      </li>
      <li>
        <strong>Display name</strong>: the name you enter at sign-up, shown at the top of the
        home screen.
      </li>
    </ul>

    <h3>Fitness and progress</h3>
    <ul>
      <li>
        <strong>Levels and progress</strong> for Strength, Cardio and Focus.
      </li>
      <li>
        <strong>Workout log</strong>: for each workout you log, or that’s credited
        automatically, we store the type (for example “Run” or “Gym visit”), the points awarded,
        the date and time, and whether it was entered manually or detected automatically.
      </li>
      <li>
        <strong>Workout windows</strong>: which scheduled windows you completed or missed. This
        is used to calculate your progress.
      </li>
    </ul>

    <h3>Your schedule and places</h3>
    <ul>
      <li>
        <strong>Workout times</strong>: the days and time of day you choose for Strength, Cardio
        and Focus.
      </li>
      <li>
        <strong>Places you choose (optional)</strong>: if you set a gym or a focus spot, we
        store that place’s map coordinates and a 100-metre radius around it.
      </li>
    </ul>

    <h3>Location</h3>
    <p>If you give the app location access:</p>
    <ul>
      <li>
        <strong>“While Using the App”</strong> access lets the map show where you are, so you
        can pin your gym or focus spot.
      </li>
      <li>
        <strong>“Always”</strong> access lets your phone’s operating system notice when you
        arrive at or leave the places you chose, even when the app is closed. This uses the
        system’s built-in geofencing (region monitoring), which runs on your device.
      </li>
      <li>
        When you arrive at one of your places, we store <strong>the time you arrived</strong>.
        When you’ve stayed 20 minutes or more, we credit the matching workout, at most once per
        day, and record <strong>the date it was credited</strong>. When you leave, the arrival
        time is cleared.
      </li>
      <li>
        <strong>
          We do not continuously track, store or upload your location or your movements.
        </strong>{' '}
        The only location data we keep is the coordinates of the places you chose yourself.
      </li>
    </ul>
    <p>
      You can turn location access off at any time in your phone’s Settings. The app still
      works, and you can log workouts manually.
    </p>

    <h3>Notifications</h3>
    <ul>
      <li>
        <strong>Push notification token</strong>: an identifier, issued by Apple or Google
        through Firebase Cloud Messaging, that lets us send workout-window reminders to your
        device.
      </li>
      <li>
        <strong>Time zone</strong>: so reminders arrive at your chosen local time.
      </li>
      <li>
        <strong>Next reminder time</strong>: calculated from your schedule and time zone.
      </li>
    </ul>
    <p>You can turn notifications off at any time in your phone’s Settings.</p>

    <h3>Profile photo: stays on your device</h3>
    <p>
      If you add a profile photo, it is saved <strong>only in the app’s private storage on your
      phone</strong>. It is <strong>never uploaded</strong> to us or any server. (Like other app
      data, it may be included in your phone’s own device backup, such as iCloud Backup, if you
      have that turned on.) You can remove it at any time from the Account screen. Choosing or
      taking a photo needs access to your photo library or camera, which you can turn off in
      Settings.
    </p>

    <h3>What we don’t collect</h3>
    <p>
      We do not use analytics, advertising, tracking or crash-reporting tools. We do not collect
      your contacts, health records, browsing history or advertising identifier.
    </p>

    <h2>2. How we use your information</h2>
    <p>We use your information only to:</p>
    <ul>
      <li>create and secure your account and sign you in;</li>
      <li>
        save and sync your progress, workout log, schedule and places across your devices;
      </li>
      <li>work out your levels, workout windows and body shape;</li>
      <li>
        automatically credit workouts when you spend 20 or more minutes at a place you chose
        (only if you’ve allowed “Always” location access);
      </li>
      <li>send workout-window reminders at the times you chose;</li>
      <li>respond to you if you contact us.</li>
    </ul>
    <p>
      We do not use your information for advertising, profiling or automated decisions with
      legal or similarly significant effects.
    </p>

    <h2>3. Legal bases (UK GDPR / EU GDPR)</h2>
    <ul>
      <li>
        <strong>Contract</strong>: to provide the app and the features you ask for (account,
        progress, schedule, reminders).
      </li>
      <li>
        <strong>Consent</strong>: for location access, notifications, and photo library or
        camera access. You give these through your phone’s permission prompts, and you can
        withdraw them at any time in Settings.
      </li>
      <li>
        <strong>Legitimate interests</strong>: to keep the service secure and working properly.
      </li>
    </ul>

    <h2>4. Where your data is stored and who processes it</h2>
    <p>
      We use <strong>Google Firebase</strong>, provided by Google LLC / Google Ireland Limited,
      as our service provider (data processor):
    </p>
    <div className="irl-table-wrap">
      <table>
        <thead>
          <tr>
            <th>Service</th>
            <th>What it does</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Firebase Authentication</td>
            <td>Accounts and sign-in</td>
            <td>Google global infrastructure</td>
          </tr>
          <tr>
            <td>Cloud Firestore</td>
            <td>Stores your progress, log, schedule, places, time zone and push token</td>
            <td>London, UK</td>
          </tr>
          <tr>
            <td>Cloud Functions</td>
            <td>Calculates and sends your reminders</td>
            <td>London, UK</td>
          </tr>
          <tr>
            <td>Firebase Cloud Messaging</td>
            <td>Delivers push notifications</td>
            <td>Google global infrastructure</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      Notifications are delivered to your device through{' '}
      <strong>Apple Push Notification service</strong> (iPhone) or{' '}
      <strong>Google Play services</strong> (Android).
    </p>
    <p>
      Some of these services may process data outside the UK/EEA (for example in the United
      States). Where they do, Google relies on approved safeguards such as the UK International
      Data Transfer Addendum and the EU Standard Contractual Clauses.
    </p>
    <p>
      We do <strong>not</strong> sell your personal information, and we do not share it with
      anyone else except where required by law.
    </p>

    <h2>5. How long we keep your data</h2>
    <p>
      We keep your data for as long as you have an account. When you delete your account (see
      below), your account, progress, workout log, schedule, places, time zone and push token
      are deleted from our systems straight away. Your profile photo is removed from your phone.
    </p>

    <h2 id="delete-account">6. Deleting your account</h2>
    <p>
      You can delete your account at any time in the app:{' '}
      <strong>tap your name → Delete account</strong>, then confirm with your password. This
      permanently deletes your account and all associated data, and it cannot be undone.
    </p>
    <p>
      If you can’t access the app, request deletion on our{' '}
      <Link to={IRL_STATS_DELETE_PATH}>account deletion page</Link>, or email <Mail /> from the
      address on your account, and we’ll delete it for you.
    </p>

    <h2>7. Your rights</h2>
    <p>
      Depending on where you live (including under UK GDPR and EU GDPR), you have the right to:
    </p>
    <ul>
      <li>access the personal data we hold about you;</li>
      <li>correct inaccurate data;</li>
      <li>delete your data (available directly in the app);</li>
      <li>receive your data in a portable format;</li>
      <li>object to or restrict certain processing;</li>
      <li>withdraw consent at any time (through your phone’s Settings).</li>
    </ul>
    <p>
      To exercise any of these, email <Mail />. If you’re in the UK and unhappy with how we’ve
      handled your data, you can complain to the{' '}
      <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
        Information Commissioner’s Office (ico.org.uk)
      </a>
      . If you’re in the EU, you can contact your local data protection authority.
    </p>

    <h2>8. Children</h2>
    <p>
      IRL Stats is not directed at children under 13, and we do not knowingly collect personal
      information from them. If you believe a child under 13 has created an account, contact us
      and we’ll delete it.
    </p>

    <h2>9. Security</h2>
    <p>
      Data is sent over encrypted connections (HTTPS/TLS) and stored with Google Firebase.
      Access is restricted so that each signed-in user can read and change only their own data.
      No method of transmission or storage is completely secure, but we take reasonable steps to
      protect your information.
    </p>

    <h2>10. Changes to this policy</h2>
    <p>
      If we change this policy, we’ll update the “Last updated” date above, and for significant
      changes we’ll let you know in the app.
    </p>

    <h2>11. Contact</h2>
    <p>
      <strong>Blundell Technologies</strong>
      <br />
      Email: <Mail />
    </p>
  </IrlStatsLayout>
);

export default IrlStatsPrivacy;
