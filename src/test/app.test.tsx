import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { DollarSign } from "lucide-react";
import App from "@/App";
import { KpiCard } from "@/components/KpiCard";
import Proposals from "@/pages/Proposals";
import Clients from "@/pages/Clients";

describe("App", () => {
  it("opens on the dashboard with the Artemon sidebar", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Dashboard" })).toBeInTheDocument();
    expect(screen.getByText("Artemon")).toBeInTheDocument();
    expect(screen.getByText("Total Revenue")).toBeInTheDocument();
  });
});

describe("KpiCard", () => {
  it("shows the value and colors a positive change green", () => {
    render(<KpiCard title="Revenue" value="$262,000" change="+7% MoM" changeType="positive" icon={DollarSign} />);
    expect(screen.getByText("$262,000")).toBeInTheDocument();
    expect(screen.getByText("+7% MoM")).toHaveClass("text-success");
  });

  it("colors a negative change red", () => {
    render(<KpiCard title="Expenses" value="$158,000" change="+4% MoM" changeType="negative" icon={DollarSign} />);
    expect(screen.getByText("+4% MoM")).toHaveClass("text-destructive");
  });
});

describe("Proposals search", () => {
  it("filters by proposal title", () => {
    render(
      <MemoryRouter>
        <Proposals />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByPlaceholderText("Search proposals..."), { target: { value: "tax" } });
    expect(screen.getByText("Tax Optimization Strategy")).toBeInTheDocument();
    expect(screen.queryByText("M&A Advisory")).not.toBeInTheDocument();
  });
});

describe("Clients search", () => {
  it("filters by client name", () => {
    render(
      <MemoryRouter>
        <Clients />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByPlaceholderText("Search clients..."), { target: { value: "green" } });
    expect(screen.getByText("GreenLeaf Co")).toBeInTheDocument();
    expect(screen.queryByText("Acme Corp")).not.toBeInTheDocument();
  });
});
