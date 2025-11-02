/* eslint-disable no-undef */
import { render, screen, fireEvent } from "@testing-library/react";
import App, { getSum } from "../App";

// ✅ Test hàm getSum
test("getSum should return correct sum", () => {
    expect(getSum(1, 2)).toBe(3);
});

// ✅ Test render component
test("renders component", () => {
    render(<App />);
    expect(screen.getByTestId("value-one-input")).toBeInTheDocument();
    expect(screen.getByTestId("value-two-input")).toBeInTheDocument();
    expect(screen.getByTestId("button-add")).toBeInTheDocument();
    expect(screen.getByTestId("result")).toBeInTheDocument();
});

// ✅ Test hiển thị kết quả tính tổng đúng
test("should display sum result", () => {
    render(<App />);

    const input1 = screen.getByTestId("value-one-input");
    const input2 = screen.getByTestId("value-two-input");
    const button = screen.getByTestId("button-add");
    const result = screen.getByTestId("result");

    fireEvent.change(input1, { target: { value: "1" } });
    fireEvent.change(input2, { target: { value: "2" } });
    fireEvent.click(button);

    expect(result.textContent).toBe("Result: 3");
});