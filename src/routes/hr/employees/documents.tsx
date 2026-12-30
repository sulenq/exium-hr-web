// src/routes/hr/employees/documents.tsx

import { HrEmployeesDocumentsPage } from "@/features/hr/pages/hr.employees-documents.page";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/hr/employees/documents")({
  component: RouteComponent,
});

function RouteComponent() {
  return <HrEmployeesDocumentsPage />;
}
