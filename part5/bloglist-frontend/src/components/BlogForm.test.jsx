import { render, screen } from "@testing-library/react";
import BlogForm from "./BlogForm";
import userEvent from "@testing-library/user-event";

test("<BlogForm/> calls the event handler once on submit", async () => {
  const user = userEvent.setup();
  const createBlog = vi.fn();

  const { container } = render(<BlogForm createBlog={createBlog} />);

  const titleInput = container.querySelector("#title-input");
  const authorInput = container.querySelector("#author-input");
  const urlInput = container.querySelector("#url-input");
  const createButton = screen.getByText("Create");

  await user.type(titleInput, "New Blog");
  await user.type(authorInput, "Me");
  await user.type(urlInput, "newBlog.com");
  await userEvent.click(createButton);

  expect(createBlog.mock.calls[0][0].title).toBe("New Blog")
  expect(createBlog.mock.calls[0][0].author).toBe("Me")
  expect(createBlog.mock.calls[0][0].url).toBe("newBlog.com")
  
});
