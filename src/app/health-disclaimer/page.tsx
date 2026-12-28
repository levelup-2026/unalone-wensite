import { Policy } from "@/components/policy";

export const metadata = { title: "Health Disclaimer | Unalone" };

export default function HealthDisclaimerPage() {
  return (
    <Policy>
      <p>Unalone</p>
      <h1>Health Disclaimer</h1>
      <p><strong>Last Updated: December 17, 2026</strong></p>

      <h2>1. General Information</h2>
      <p>Welcome to Unalone.</p>
      <p>The information provided on our website, social media platforms, advertisements, educational resources, consultations, and wellness programmes is intended for general educational and informational purposes.</p>
      <p>Our objective is to help individuals develop a better understanding of health, nutrition, fitness, and lifestyle-related wellness practices.</p>
      <p>The information shared by Unalone should not be considered a substitute for professional medical advice, diagnosis, or treatment.</p>

      <h2>2. No Medical Diagnosis or Treatment</h2>
      <p>Unalone does not claim that its educational content or general wellness services can diagnose, treat, cure, or prevent any disease or medical condition.</p>
      <p>Our wellness guidance is intended to support healthy lifestyle practices and general wellbeing.</p>
      <p>Any information relating to hormonal health, metabolic health, nutrition, fitness, or other health-related subjects should be understood in an educational context.</p>
      <p>For medical concerns, please consult a qualified healthcare professional.</p>

      <h2>3. Individual Health Conditions</h2>
      <p>Every individual has different health requirements, medical history, lifestyle circumstances, and health goals.</p>
      <p>Information that may be appropriate for one person may not be suitable for another.</p>
      <p>If you have an existing medical condition, are pregnant, are breastfeeding, are taking prescribed medication, or have specific health concerns, consult your healthcare provider before making changes to your diet, exercise routine, supplements, or other health practices.</p>

      <h2>4. No Guaranteed Results</h2>
      <p>Unalone does not guarantee specific health outcomes or results.</p>
      <p>Individual experiences may vary depending on several factors, including:</p>
      <ul className="mb-3 list-disc pl-6">
        <li>Existing health conditions</li>
        <li>Medical history</li>
        <li>Genetics</li>
        <li>Lifestyle habits</li>
        <li>Dietary practices</li>
        <li>Physical activity</li>
        <li>Consistency and individual circumstances</li>
      </ul>
      <p>Any results, testimonials, or personal experiences presented through our marketing materials are individual accounts and should not be interpreted as typical or guaranteed outcomes.</p>

      <h2>5. Nutrition and Dietary Information</h2>
      <p>Nutritional information, recipes, meal suggestions, and dietary recommendations shared by Unalone are intended for general educational purposes.</p>
      <p>They are not intended to replace individualised medical nutrition therapy or advice from a qualified healthcare professional.</p>
      <p>Food requirements, nutritional needs, and dietary suitability vary from person to person.</p>

      <h2>6. Exercise and Physical Activity</h2>
      <p>Exercise and physical activity recommendations should be approached according to individual fitness levels and physical capabilities.</p>
      <p>Before starting a new exercise routine, individuals with existing medical conditions or physical limitations should seek appropriate medical guidance.</p>
      <p>Stop any activity that causes unusual pain, dizziness, discomfort, or other concerning symptoms and seek medical assistance when necessary.</p>

      <h2>7. Medication and Medical Decisions</h2>
      <p>Unalone does not recommend that individuals discontinue, reduce, or change prescribed medication without consulting their treating healthcare professional.</p>
      <p>Any decisions relating to medical treatment, medication, diagnostic tests, or healthcare procedures should be made in consultation with qualified medical professionals.</p>

      <h2>8. External Research and References</h2>
      <p>Our educational materials may refer to publicly available research, studies, articles, or other educational resources.</p>
      <p>Scientific knowledge and healthcare recommendations may evolve over time.</p>
      <p>While we make reasonable efforts to provide useful and accurate information, we do not guarantee that every piece of information will be complete, current, or applicable to every individual.</p>

      <h2>9. Emergency Situations</h2>
      <p>Our website, consultations, and wellness services are not intended for medical emergencies.</p>
      <p>If you experience severe symptoms or require urgent medical assistance, contact emergency services or visit the nearest appropriate medical facility.</p>

      <h2>10. Acceptance of Disclaimer</h2>
      <p>By accessing the Unalone website or using its educational resources and wellness services, you acknowledge that you understand the limitations described in this Health Disclaimer.</p>
      <p>You remain responsible for seeking appropriate professional healthcare advice and making informed decisions about your health.</p>

      <h2>11. Contact Information</h2>
      <p>For questions regarding this Health Disclaimer, please contact:</p>
      <p>
        <strong>Company Name:</strong> Unalone<br />
        <strong>Email:</strong>{" "}
        <a className="underline" href="mailto:agam@unalonehealth.com">agam@unalonehealth.com</a>
      </p>
    </Policy>
  );
}
