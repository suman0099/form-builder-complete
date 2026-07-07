import { FormInputs } from "./FormInputs";
import { FormPreview } from "./FormPreview";
import { FormProvider } from "./FormContext";

import "./App.css"

export default function App() {
  return (
    <FormProvider>
      <div className="App">
        <div>
          <FormInputs />
        </div>
        <div>
          <FormPreview />
        </div>
      </div>
    </FormProvider>
  );
}