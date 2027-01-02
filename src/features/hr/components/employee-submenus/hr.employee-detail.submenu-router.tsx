// src/features/hr/components/employee-submenus/hr.employee-detail.submenu-router.tsx

import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { StateRetry } from "@/design-system/components/feedback/state-retry/state.retry";
import { Center } from "@/design-system/components/layout/center/center";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { ActivitySubmenuView } from "@/features/hr/components/employee-submenus/activity/activity-submenu.view";
import { AssetsSubmenuView } from "@/features/hr/components/employee-submenus/assets/assets-submenu.view";
import { AttendanceSubmenuView } from "@/features/hr/components/employee-submenus/attendance/attendance-submenu.view";
import { CareerSubmenuView } from "@/features/hr/components/employee-submenus/career/career-submenu.view";
import { DocumentsSubmenuView } from "@/features/hr/components/employee-submenus/documents/documents-submenu.view";
import { EducationSubmenuView } from "@/features/hr/components/employee-submenus/education/education-submenu.view";
import { EmploymentSubmenuView } from "@/features/hr/components/employee-submenus/employment/employment-submenu.view";
import { FamilySubmenuView } from "@/features/hr/components/employee-submenus/family/family-submenu.view";
import { LeaveSubmenuView } from "@/features/hr/components/employee-submenus/leave/leave-submenu.view";
import { LicensesSubmenuView } from "@/features/hr/components/employee-submenus/licenses/licenses-submenu.view";
import { LoansSubmenuView } from "@/features/hr/components/employee-submenus/loans/loans-submenu.view";
import { OvertimeSubmenuView } from "@/features/hr/components/employee-submenus/overtime/overtime-submenu.view";
import { PayrollSubmenuView } from "@/features/hr/components/employee-submenus/payroll/payroll-submenu.view";
import { PerformanceSubmenuView } from "@/features/hr/components/employee-submenus/performance/performance-submenu.view";
import { ReimbursementsSubmenuView } from "@/features/hr/components/employee-submenus/reimbursements/reimbursements-submenu.view";
import { EmployeeDetailSubmenuPanelLayout } from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import { useEmployeeSubmenuBundleQuery } from "@/features/hr/hooks/use-employee-submenus.query";
import type { HrEmployeeDetailSubmenuRouterProps } from "@/features/hr/types/employee-submenus.type";

export const HrEmployeeDetailSubmenuRouter = (
  props: HrEmployeeDetailSubmenuRouterProps,
) => {
  // Props
  const { employee, menu } = props;

  // Hooks
  const { data, isLoading, isError, refetch } = useEmployeeSubmenuBundleQuery(
    employee.id,
  );

  if (isLoading) {
    return (
      <EmployeeDetailSubmenuPanelLayout employee={employee} menu={menu}>
        <VStack gap={3} p={4} w={"full"}>
          <Skeleton h={"96px"} w={"full"} />

          <Skeleton h={"220px"} w={"full"} />
        </VStack>
      </EmployeeDetailSubmenuPanelLayout>
    );
  }

  if (isError || !data) {
    return (
      <EmployeeDetailSubmenuPanelLayout employee={employee} menu={menu}>
        <Center px={4} py={8} w={"full"}>
          <StateRetry
            title={`Gagal memuat ${menu.title}`}
            description={"Terjadi kendala saat mengambil data karyawan."}
            onRetry={() => {
              void refetch();
            }}
          />
        </Center>
      </EmployeeDetailSubmenuPanelLayout>
    );
  }

  if (menu.key === "employment") {
    return (
      <EmploymentSubmenuView
        employee={employee}
        menu={menu}
        data={data.employment}
      />
    );
  }
  if (menu.key === "attendance") {
    return (
      <AttendanceSubmenuView
        employee={employee}
        menu={menu}
        data={data.attendance}
      />
    );
  }
  if (menu.key === "leave") {
    return (
      <LeaveSubmenuView employee={employee} menu={menu} data={data.leave} />
    );
  }
  if (menu.key === "overtime") {
    return (
      <OvertimeSubmenuView
        employee={employee}
        menu={menu}
        data={data.overtime}
      />
    );
  }
  if (menu.key === "payroll") {
    return (
      <PayrollSubmenuView employee={employee} menu={menu} data={data.payroll} />
    );
  }
  if (menu.key === "documents") {
    return (
      <DocumentsSubmenuView
        employee={employee}
        menu={menu}
        data={data.documents}
      />
    );
  }
  if (menu.key === "reimbursements") {
    return (
      <ReimbursementsSubmenuView
        employee={employee}
        menu={menu}
        items={data.reimbursements}
      />
    );
  }
  if (menu.key === "loans") {
    return (
      <LoansSubmenuView employee={employee} menu={menu} items={data.loans} />
    );
  }
  if (menu.key === "performance") {
    return (
      <PerformanceSubmenuView
        employee={employee}
        menu={menu}
        data={data.performance}
      />
    );
  }
  if (menu.key === "career") {
    return (
      <CareerSubmenuView employee={employee} menu={menu} items={data.career} />
    );
  }
  if (menu.key === "licenses") {
    return (
      <LicensesSubmenuView
        employee={employee}
        menu={menu}
        items={data.licenses}
      />
    );
  }
  if (menu.key === "family") {
    return (
      <FamilySubmenuView employee={employee} menu={menu} items={data.family} />
    );
  }
  if (menu.key === "education") {
    return (
      <EducationSubmenuView
        employee={employee}
        menu={menu}
        data={data.education}
      />
    );
  }
  if (menu.key === "assets") {
    return (
      <AssetsSubmenuView employee={employee} menu={menu} items={data.assets} />
    );
  }
  if (menu.key === "activity") {
    return (
      <ActivitySubmenuView
        employee={employee}
        menu={menu}
        items={data.activity}
      />
    );
  }

  return (
    <EmployeeDetailSubmenuPanelLayout employee={employee} menu={menu}>
      <Center px={4} py={8} w={"full"}>
        <StateNoData
          icon={menu.icon}
          title={`Belum ada tampilan ${menu.title}`}
          description={menu.description}
        />
      </Center>
    </EmployeeDetailSubmenuPanelLayout>
  );
};
