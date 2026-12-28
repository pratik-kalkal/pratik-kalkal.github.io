// Three-phase inverter gates from fixed switching angles
// Angles (deg): 12.0177, 23.265, 31.2944, 45.8844, 51.9755
// Clock 100 MHz, output 60.0000 Hz, dead time 500 ns
// Starting point from pratikkalkal.fyi. No warranty. Simulate it, then test at low voltage.
module angle_pwm (
  input  wire       clk,
  input  wire       rst,   // synchronous, active high
  input  wire       en,    // 0 turns every gate off
  output wire [2:0] hi,    // upper switches: hi[0]=A, hi[1]=B, hi[2]=C
  output wire [2:0] lo     // lower switches
);
  localparam [20:0] N    = 21'd1666668;   // clock ticks in one cycle
  localparam [20:0] HALF = 21'd833334;
  localparam START = 1'b0;             // level just after 0 degrees

  reg [20:0] pa, pb, pc;             // position of each phase in its cycle
  always @(posedge clk)
    if (rst) begin
      pa <= 0;
      pb <= 21'd1111112;              // B runs 120 degrees behind A
      pc <= 21'd555556;              // C runs 240 degrees behind A
    end else begin
      pa <= (pa == N-1) ? 0 : pa + 1'b1;
      pb <= (pb == N-1) ? 0 : pb + 1'b1;
      pc <= (pc == N-1) ? 0 : pc + 1'b1;
    end

  // The level flips at every angle, and the second half cycle is the inverse of the first.
  function level(input [20:0] p);
    reg [20:0] q;
    begin
      q = (p >= HALF) ? p - HALF : p;
      level = START ^ (p >= HALF)
            ^ (q >= 21'd55638) ^ (q >= 21'd107708) ^ (q >= 21'd144882)
            ^ (q >= 21'd212428) ^ (q >= 21'd240628) ^ (q >= 21'd592706)
            ^ (q >= 21'd620906) ^ (q >= 21'd688452) ^ (q >= 21'd725626)
            ^ (q >= 21'd777696);
    end
  endfunction

  reg [2:0] d;
  always @(posedge clk) d <= {level(pc), level(pb), level(pa)};

  dead_time #(.TICKS(50)) da (clk, rst, en, d[0], hi[0], lo[0]);
  dead_time #(.TICKS(50)) db (clk, rst, en, d[1], hi[1], lo[1]);
  dead_time #(.TICKS(50)) dc (clk, rst, en, d[2], hi[2], lo[2]);
endmodule

// Both switches of a leg stay off for TICKS clocks after every change.
module dead_time #(parameter integer TICKS = 50) (
  input  wire clk, rst, en, d,
  output reg  hi, lo
);
  reg last;
  reg [15:0] t;
  always @(posedge clk)
    if (rst || !en) begin
      hi <= 1'b0; lo <= 1'b0; last <= d; t <= TICKS;
    end else if (d != last) begin
      hi <= 1'b0; lo <= 1'b0; last <= d; t <= TICKS - 1;
    end else if (t != 0)
      t <= t - 1'b1;
    else begin
      hi <= last; lo <= ~last;
    end
endmodule
