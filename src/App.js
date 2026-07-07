import { FormInputs } from "./FormInputs";
import { FormPreview } from "./FormPreview";
import { FormProvider } from "./FormContext";

import "./App.css";

export default function App() {
  return (
    <FormProvider>
      <div className="app">
        <header className="app-header">
          <h1>Form Builder</h1>
          <p>Design forms visually and preview them in real time</p>
        </header>
        <main className="app-main">
          <FormInputs />
          <FormPreview />
        </main>
      </div>
    </FormProvider>
  );
}
