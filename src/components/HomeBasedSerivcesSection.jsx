import { Container } from "react-bootstrap";

const DaycareService = () => (
  <>
    <Container className="services-container mb-3  ">
      <div className="services-text-box">Home Care Services</div>
    </Container>
    <div className="box mb-3">
      <div className="row" id="home-medical">
        <h2>Home Medical &amp; Home Nursing Services</h2>

        <p>
          Our Home Medical and Home Nursing Services provide medical and nursing
          care to homebound clients, supporting their health and well-being in
          the comfort of their own homes.
        </p>

        <h5>Service Boundaries</h5>
        <div>
          <ul>
            <li>Sembawang</li>
            <li>Admiralty</li>
            <li>Marsiling</li>
            <li>Woodlands</li>
            <li>Chong Pang</li>
            <li>Yishun</li>
            <li>Khatib</li>
          </ul>
        </div>

        <h5>Service Targets</h5>
        <p>Homebound clients who require medical and/or nursing care.</p>

        <h5>Service Model (Home Medical)</h5>
        <p>
          Our doctors and registered nurses provide medical care and management
          to support the healthcare needs of homebound clients.
        </p>

        <div>
          <ul>
            <li>Assessment and review of clients' health status</li>
            <li>
              Ordering and reviewing diagnostic tests, including chest X-rays
              and blood tests
            </li>
            <li>Prescription of medications</li>
            <li>
              Referral to other healthcare professionals, including nurses for
              nursing interventions and therapists for rehabilitation
              interventions
            </li>
          </ul>
        </div>

        <h5>Service Model (Home Nursing)</h5>
        <p>
          Our nursing team provides personalised nursing care to support clients
          and their caregivers in managing their healthcare needs at home.
        </p>

        <div>
          <ul>
            <li>
              Monitoring of clients' general health conditions, including blood
              glucose and blood pressure monitoring
            </li>
            <li>
              Medication management, including pre-packing of oral medications
              and preparation of insulin
            </li>
            <li>Administration of injections and loading of insulin</li>
            <li>
              Nasogastric tube (NGT) replacement and percutaneous endoscopic
              gastrostomy (PEG) tube management
            </li>
            <li>Male and female urinary catheter replacement and management</li>
            <li>Wound and stoma care</li>
            <li>Client and/or caregiver education and training</li>
          </ul>
        </div>

        <hr />
      </div>
      <div className="row" id="Home-Help-Services">
        <h2>Home Help Services</h2>
        <p>
          Home Help Services provide the five services to frail seniors and
          those who suffer from chronic diseases. We are here to support working
          family members in the care of the frail seniors. We extend our
          services to those who do not meet the criteria but are disabled and
          require care.
        </p>

        <h4>Service Boundaries</h4>
        <p>
          <ul>
            <li>Yishun</li>

            <li>Sembawang</li>
            <li>Admiralty</li>
            <li>Woodlands</li>
            <li>Marsiling</li>
            <li>Canberra</li>
          </ul>
        </p>

        <h5>Service Model</h5>
        <p>
          <ul>
            <li>Meals-on-Wheels Assistance</li>
            <li>Medical Escort Assistance</li>
          </ul>
        </p>
        <p></p>
      </div>
    </div>
  </>
);

export default DaycareService;
