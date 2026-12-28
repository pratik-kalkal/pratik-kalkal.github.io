// Runs one full cycle and checks the pattern.
`timescale 1ns/1ps
module tb;
  reg clk = 0, rst = 1, en = 0;
  wire [2:0] hi, lo;
  integer rises = 0, k = 0, off = 0, least = 1000000, bad = 0;
  angle_pwm dut (clk, rst, en, hi, lo);
  always #5 clk = ~clk;
  always @(posedge hi[0]) rises = rises + 1;
  initial begin
    repeat (4) @(posedge clk);
    rst = 0; en = 1;
    repeat (1666726) begin
      @(negedge clk);
      if (|(hi & lo)) bad = bad + 1;               // must never happen
      if (!hi[0] && !lo[0]) off = off + 1;
      else begin
        if (off > 0 && k > 58 && off < least) least = off;
        off = 0;
      end
      k = k + 1;
    end
    $display("overlaps %0d, shortest gap %0d ticks, upper switch A turned on %0d times", bad, least, rises);
    $finish;
  end
endmodule
