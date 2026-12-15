import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SpeakButton } from ".";

// jsdom has no Web Speech API, so the tests put fake versions on the global.
class FakeUtterance {
  text: string;
  lang = "";
  rate = 1;
  constructor(text: string) {
    this.text = text;
  }
}

describe("SpeakButton", () => {
  let speakMock: ReturnType<typeof vi.fn>;
  let cancelMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    speakMock = vi.fn();
    cancelMock = vi.fn();
    vi.stubGlobal("SpeechSynthesisUtterance", FakeUtterance);
    vi.stubGlobal("speechSynthesis", { speak: speakMock, cancel: cancelMock });
  });

  it("speaks the text in Brazilian Portuguese when clicked", async () => {
    const user = userEvent.setup();
    render(<SpeakButton text="A conta, por favor" />);

    await user.click(
      screen.getByRole("button", { name: "Listen: A conta, por favor" }),
    );

    expect(speakMock).toHaveBeenCalledWith(
      expect.objectContaining({ text: "A conta, por favor", lang: "pt-BR" }),
    );
  });

  it("cancels what is playing before speaking", async () => {
    const user = userEvent.setup();
    render(<SpeakButton text="Oi" />);

    await user.click(screen.getByRole("button", { name: "Listen: Oi" }));

    expect(cancelMock).toHaveBeenCalled();
  });
});

// No beforeEach here: jsdom has no speechSynthesis, like an old browser.
describe("SpeakButton without speech support", () => {
  it("renders nothing", () => {
    render(<SpeakButton text="Oi" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
