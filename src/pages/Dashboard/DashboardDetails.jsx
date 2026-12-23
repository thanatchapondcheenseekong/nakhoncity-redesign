import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { budgetYearsData } from "../../Data/dashboardData";
import { apiFetch } from "../../api/client";

const formatCurrency = (num) => {
  return Number(num || 0).toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

function ComparisonBarChart({
  title,
  actualLabel,
  actualBarColor,
  data,
  yTicks,
  maxValue,
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-start sm:gap-2">
        <h2 className="text-base font-semibold text-gray-900 sm:text-xl">
          {title}
        </h2>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 sm:flex-col sm:items-end">
          <span className="text-[11px] text-gray-500 sm:text-xs">
            หน่วย : ล้านบาท
          </span>
          <div className="flex items-center gap-3 text-[11px] text-gray-600 sm:mt-1.5 sm:gap-4 sm:text-xs">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-[#D9D9D9] sm:h-3 sm:w-3" />
              ประมาณการ
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className="inline-block h-2.5 w-2.5 rounded-[2px] sm:h-3 sm:w-3"
                style={{ backgroundColor: actualBarColor }}
              />
              {actualLabel}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto pb-1 sm:mt-6 sm:pb-2">
        <div className="min-w-[360px] sm:min-w-[420px]">
          <div className="relative flex h-[180px] sm:h-[240px]">
            <div className="flex w-8 shrink-0 flex-col justify-between pr-1.5 text-right text-[10px] text-gray-500 sm:w-9 sm:pr-2 sm:text-[11px]">
              {yTicks.map((tick) => (
                <span key={tick} className="leading-none">
                  {tick}
                </span>
              ))}
            </div>

            <div className="relative flex-1 border-b border-l border-gray-400">
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
                {yTicks.map((tick) => (
                  <div
                    key={tick}
                    className="w-full border-t border-gray-100 first:border-t-gray-200"
                  />
                ))}
              </div>

              <div className="relative z-10 flex h-full items-end justify-around px-1 sm:px-2">
                {data.map((item) => {
                  const estMillion = Number(item.estimated_amount) / 1_000_000;
                  const actMillion = Number(item.actual_amount) / 1_000_000;
                  const estHeight = Math.min(
                    (estMillion / maxValue) * 100,
                    100
                  );
                  const actHeight = Math.min(
                    (actMillion / maxValue) * 100,
                    100
                  );

                  return (
                    <div
                      key={item.id}
                      className="group flex h-full flex-1 flex-col items-center justify-end px-0.5 sm:px-1"
                    >
                      <div className="flex h-full w-full items-end justify-center gap-0.5 sm:gap-1">
                        <div
                          title={`ประมาณการ ${item.category_name}: ${estMillion.toLocaleString(
                            "th-TH"
                          )} ล้านบาท`}
                          className="w-2.5 rounded-t-[2px] bg-[#D9D9D9] transition-all duration-300 group-hover:opacity-80 sm:w-4 md:w-5"
                          style={{ height: `${estHeight}%` }}
                        />
                        <div
                          title={`${actualLabel} ${item.category_name}: ${actMillion.toLocaleString(
                            "th-TH"
                          )} ล้านบาท`}
                          className="w-2.5 rounded-t-[2px] transition-all duration-300 group-hover:opacity-80 sm:w-4 md:w-5"
                          style={{
                            height: `${actHeight}%`,
                            backgroundColor: actualBarColor,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-1.5 flex pl-8 sm:mt-2 sm:pl-9">
            <div className="flex flex-1 justify-around px-1 sm:px-2">
              {data.map((item) => (
                <div
                  key={item.id}
                  className="flex-1 px-0.5 text-center text-[9px] leading-tight text-gray-600 sm:text-[11px]"
                >
                  {item.category_name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardDetails() {
  const { year } = useParams();

  const fallbackBudget =
    budgetYearsData.find((b) => String(b.fiscal_year) === String(year)) ||
    budgetYearsData[0];

  const [budget, setBudget] = useState(fallbackBudget);

  useEffect(() => {
    const fb =
      budgetYearsData.find((b) => String(b.fiscal_year) === String(year)) ||
      budgetYearsData[0];
    apiFetch(`get_budgets.php?year=${encodeURIComponent(year)}`)
      .then((data) => {
        if (data && data.fiscal_year) {
          setBudget(data);
        }
      })
      .catch(() => {
        setBudget(fb);
      })
      .finally(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
  }, [year]);

  const netBalance =
    Number(budget.total_act_income) - Number(budget.total_act_expense);
  const isIncomeAboveEst =
    Number(budget.total_act_income) >= Number(budget.total_est_income);
  const isExpenseBelowEst =
    Number(budget.total_act_expense) <= Number(budget.total_est_expense);

  const incomeItems = (budget.items || []).filter(
    (item) => item.flow_type === "income"
  );
  const outcomeItems = (budget.items || []).filter(
    (item) => item.flow_type === "outcome" || item.flow_type === "expense"
  );

  return (
    <main className="min-h-screen bg-[#FAFAFA] pb-12 sm:pb-16">
      <section className="mt-10 w-full bg-[#E2F3E7] px-4 py-6 text-center sm:py-10 lg:py-12">
        <h1 className="text-base font-semibold leading-snug text-gray-900 sm:text-xl xl:text-3xl">
          รายงานการรับ-จ่ายเงิน
          <span className="block sm:inline">
            {" "}
            ประจำปีงบประมาณ พ.ศ. {budget.fiscal_year}
          </span>
        </h1>
        <div className="mx-auto my-2.5 h-1 w-12 rounded-full bg-[#1EAA44] sm:my-3 sm:w-14" />
        <p className="text-[11px] text-gray-700 sm:text-sm">
          {budget.period_label}
          {budget.uploaded_by_name
            ? ` • อัปโหลดโดย ${budget.uploaded_by_name}`
            : ""}
        </p>
      </section>

      <div className="mx-auto mt-6 max-w-[1180px] px-4 sm:mt-8 sm:px-8 lg:mt-10 lg:px-10">
        <div className="flex gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:pb-0 lg:gap-6">
          <div className="min-w-[200px] flex-1 shrink-0 rounded-xl bg-white p-4 shadow-sm sm:min-w-0 sm:rounded-2xl sm:p-4 lg:p-6">
            <p className="text-[11px] text-gray-600 sm:text-xs lg:text-sm">
              รายรับจริง (รวม)
            </p>
            <p className="mt-1 text-base font-medium tracking-tight text-[#1EAA44] sm:mt-2 sm:text-lg md:text-xl lg:text-[28px]">
              {formatCurrency(budget.total_act_income)}
            </p>
            <div className="hidden sm:mt-3 sm:block">
              <span
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-medium lg:gap-1.5 lg:px-2.5 lg:py-1 lg:text-xs ${
                  isIncomeAboveEst
                    ? "bg-[#E2F3E7] text-[#1EAA44]"
                    : "bg-[#FCE8EA] text-[#EF4444]"
                }`}
              >
                {isIncomeAboveEst ? "สูงกว่าประมาณการ" : "ต่ำกว่าประมาณการ"}
              </span>
            </div>
          </div>

          <div className="min-w-[200px] flex-1 shrink-0 rounded-xl bg-white p-4 shadow-sm sm:min-w-0 sm:rounded-2xl sm:p-4 lg:p-6">
            <p className="text-[11px] text-gray-600 sm:text-xs lg:text-sm">
              รายจ่ายจริง (รวม)
            </p>
            <p className="mt-1 text-base font-medium tracking-tight text-[#EF4444] sm:mt-2 sm:text-lg md:text-xl lg:text-[28px]">
              {formatCurrency(budget.total_act_expense)}
            </p>
            <div className="hidden sm:mt-3 sm:block">
              <span
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-medium lg:gap-1.5 lg:px-2.5 lg:py-1 lg:text-xs ${
                  isExpenseBelowEst
                    ? "bg-[#FCE8EA] text-[#EF4444]"
                    : "bg-[#FEF3C7] text-[#D97706]"
                }`}
              >
                {isExpenseBelowEst ? "ต่ำกว่าประมาณการ" : "สูงกว่าประมาณการ"}
              </span>
            </div>
          </div>

          <div className="min-w-[200px] flex-1 shrink-0 rounded-xl bg-white p-4 shadow-sm sm:min-w-0 sm:rounded-2xl sm:p-4 lg:p-6">
            <p className="text-[11px] text-gray-600 sm:text-xs lg:text-sm">
              เงินคงเหลือสุทธิ
            </p>
            <p className="mt-1 text-base font-medium tracking-tight text-gray-900 sm:mt-2 sm:text-lg md:text-xl lg:text-[28px]">
              {netBalance >= 0 ? "+ " : "- "}
              {formatCurrency(Math.abs(netBalance))}
            </p>
            <p className="hidden text-[10px] text-gray-500 sm:mt-3 sm:block lg:text-xs">
              รายรับจริง - รายจ่ายจริง
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-2">
          <ComparisonBarChart
            title="เปรียบเทียบรายรับ"
            actualLabel="รายรับจริง"
            actualBarColor="#A6E3B6"
            data={incomeItems}
            yTicks={[900, 800, 700, 600, 500, 400, 300, 200, 100, 0]}
            maxValue={900}
          />

          <ComparisonBarChart
            title="เปรียบเทียบรายจ่าย"
            actualLabel="รายจ่ายจริง"
            actualBarColor="#EF4444"
            data={outcomeItems}
            yTicks={[600, 500, 400, 300, 200, 100, 0]}
            maxValue={600}
          />
        </div>
      </div>
    </main>
  );
}

export default DashboardDetails;
