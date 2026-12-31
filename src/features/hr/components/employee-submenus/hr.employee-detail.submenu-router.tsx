// src/features/hr/components/employee-submenus/hr.employee-detail.submenu-router.tsx

import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { StateRetry } from "@/design-system/components/feedback/state-retry/state.retry";
import { Center } from "@/design-system/components/layout/center/center";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import {
  DocumentsSubmenuView,
  LoansSubmenuView,
  PayrollSubmenuView,
  ReimbursementsSubmenuView,
} from "@/features/hr/components/employee-submenus/submenu-finance.views";
import {
  CareerSubmenuView,
  LicensesSubmenuView,
  PerformanceSubmenuView,
} from "@/features/hr/components/employee-submenus/submenu-growth.views";
import {
  ActivitySubmenuView,
  AssetsSubmenuView,
  EducationSubmenuView,
  FamilySubmenuView,
} from "@/features/hr/components/employee-submenus/submenu-personal.views";
import {
  AttendanceSubmenuView,
  EmploymentSubmenuView,
  LeaveSubmenuView,
  OvertimeSubmenuView,
} from "@/features/hr/components/employee-submenus/submenu-work.views";
import { useEmployeeSubmenuBundleQuery } from "@/features/hr/hooks/use-employee-submenus.query";
import type { HrEmployeeDetailSubmenuRouterProps } from "@/features/hr/types/employee-submenus.type";

export const HrEmployeeDetailSubmenuRouter = (
  props: HrEmployeeDetailSubmenuRouterProps,
) => {
  // Props
  const { employee, menuKey, menuTitle, menuDescription, menuIcon } = props;

  // Hooks
  const { data, isLoading, isError, refetch } = useEmployeeSubmenuBundleQuery(
    employee.id,
  );

  if (isLoading) {
    return (
      <VStack gap={3} w={"full"}>
        <Skeleton h={"96px"} w={"full"} />

        <Skeleton h={"220px"} w={"full"} />
      </VStack>
    );
  }

  if (isError || !data) {
    return (
      <Center py={8} w={"full"}>
        <StateRetry
          title={`Gagal memuat ${menuTitle}`}
          description={"Terjadi kendala saat mengambil data karyawan."}
          onRetry={() => {
            void refetch();
          }}
        />
      </Center>
    );
  }

  if (menuKey === "employment") {
    return <EmploymentSubmenuView data={data.employment} />;
  }
  if (menuKey === "attendance") {
    return <AttendanceSubmenuView data={data.attendance} />;
  }
  if (menuKey === "leave") {
    return <LeaveSubmenuView employeeId={employee.id} data={data.leave} />;
  }
  if (menuKey === "overtime") {
    return (
      <OvertimeSubmenuView employeeId={employee.id} data={data.overtime} />
    );
  }
  if (menuKey === "payroll") {
    return (
      <PayrollSubmenuView employeeName={employee.name} data={data.payroll} />
    );
  }
  if (menuKey === "documents") {
    return (
      <DocumentsSubmenuView employeeId={employee.id} data={data.documents} />
    );
  }
  if (menuKey === "reimbursements") {
    return (
      <ReimbursementsSubmenuView
        employeeId={employee.id}
        items={data.reimbursements}
      />
    );
  }
  if (menuKey === "loans") {
    return <LoansSubmenuView employeeId={employee.id} items={data.loans} />;
  }
  if (menuKey === "performance") {
    return (
      <PerformanceSubmenuView
        employeeId={employee.id}
        data={data.performance}
      />
    );
  }
  if (menuKey === "career") {
    return <CareerSubmenuView employeeId={employee.id} items={data.career} />;
  }
  if (menuKey === "licenses") {
    return (
      <LicensesSubmenuView employeeId={employee.id} items={data.licenses} />
    );
  }
  if (menuKey === "family") {
    return <FamilySubmenuView employeeId={employee.id} items={data.family} />;
  }
  if (menuKey === "education") {
    return (
      <EducationSubmenuView employeeId={employee.id} data={data.education} />
    );
  }
  if (menuKey === "assets") {
    return <AssetsSubmenuView employeeId={employee.id} items={data.assets} />;
  }
  if (menuKey === "activity") {
    return <ActivitySubmenuView items={data.activity} />;
  }

  return (
    <Center py={8} w={"full"}>
      <StateNoData
        icon={menuIcon}
        title={`Belum ada tampilan ${menuTitle}`}
        description={menuDescription}
      />
    </Center>
  );
};

