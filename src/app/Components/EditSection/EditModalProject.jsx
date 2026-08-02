"use client";

import React, { useEffect, useState } from "react";
import { parseDate } from "@internationalized/date";
import { FaPlus } from "react-icons/fa";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
  Select,
  Modal,
  ListBox,
  Calendar,
  DateField,
  DatePicker,
  Fieldset,
} from "@heroui/react";
import { useRouter } from "next/navigation";

const EditModalProject = ({ project }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  // Controlled State for Stacks
  const [selectedStacks, setSelectedStacks] = useState(
    () => new Set(project?.stacks || []),
  );

  // Controlled State for Additional Info
  const [extraFields, setExtraFields] = useState(() => {
    if (
      Array.isArray(project?.additionalInfo) &&
      project.additionalInfo.length > 0
    ) {
      return project.additionalInfo.map((item, index) => ({
        id: `${project._id || "project"}-${index}`,
        name: item.name || "",
        link: item.link || "",
      }));
    }
    return [{ id: Date.now().toString(), name: "", link: "" }];
  });

  // Sync State when project prop updates
  useEffect(() => {
    if (!project) return;

    if (Array.isArray(project.stacks)) {
      setSelectedStacks(new Set(project.stacks));
    }

    if (
      Array.isArray(project.additionalInfo) &&
      project.additionalInfo.length > 0
    ) {
      setExtraFields(
        project.additionalInfo.map((item, index) => ({
          id: `${project._id || "project"}-${index}`,
          name: item.name || "",
          link: item.link || "",
        })),
      );
    } else {
      setExtraFields([{ id: Date.now().toString(), name: "", link: "" }]);
    }
  }, [project]);

  const addField = () => {
    setExtraFields((fields) => [
      ...fields,
      { id: `${Date.now()}-${fields.length}`, name: "", link: "" },
    ]);
  };

  const handleChange = (id, key, value) => {
    setExtraFields((fields) =>
      fields.map((f) => (f.id === id ? { ...f, [key]: value } : f)),
    );
  };

  const removeField = (id) => {
    setExtraFields((fields) => fields.filter((f) => f.id !== id));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const data = {
      projectName: formData.get("projectName"),
      description: formData.get("description"),
      submissionDate: formData.get("submissionDate"),
      // Explicitly pull from our React controlled state set
      stacks: Array.from(selectedStacks),
      additionalInfo: extraFields
        .filter((f) => f.name.trim() !== "" || f.link.trim() !== "")
        .map((f) => ({ name: f.name.trim(), link: f.link.trim() })),
    };

    console.log("Submitted Data:", data);
  };

  if (!project) return null;

  return (
    <Modal isOpen={open} onOpenChange={setOpen}>
      <Button variant="secondary" onPress={() => setOpen(true)}>
        <FaPlus />
        Edit Project
      </Button>

      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-[480px]">
            <Modal.CloseTrigger />

            <Modal.Header>
              <Modal.Heading>Edit Project</Modal.Heading>
            </Modal.Header>

            <Modal.Body className="overflow-y-auto max-h-[80vh]">
              <Form className="flex w-full flex-col gap-4" onSubmit={onSubmit}>
                {/* Title */}
                <TextField
                  isRequired
                  name="projectName"
                  defaultValue={project.projectName || ""}
                >
                  <Label>Project Title</Label>
                  <Input
                    placeholder="Enter project title"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                {/* Description */}
                <TextField
                  isRequired
                  name="description"
                  defaultValue={project.description || ""}
                >
                  <Label>Project Description</Label>
                  <Input
                    placeholder="Enter project description"
                    className="border border-gray-700"
                  />
                  <FieldError />
                </TextField>

                {/* Stacks */}
                <Select
                  isRequired
                  className="w-full"
                  placeholder="Select stacks used"
                  selectionMode="multiple"
                  selectedKeys={selectedStacks}
                  onSelectionChange={(keys) => {
                    setSelectedStacks(new Set(keys));
                  }}
                >
                  <Label>Technology Stacks</Label>
                  <Select.Trigger>
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover>
                    <ListBox selectionMode="multiple">
                      {(project.stacks || []).map((item) => (
                        <ListBox.Item key={item} id={item} textValue={item}>
                          {item}
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Select.Popover>
                </Select>

                {/* Submission Date */}
                <DatePicker
                  isRequired
                  name="submissionDate"
                  className="w-full"
                  defaultValue={
                    project.submissionDate
                      ? parseDate(project.submissionDate.split("T")[0])
                      : undefined
                  }
                >
                  <Label>Submission Date</Label>
                  <DateField.Group fullWidth>
                    <DateField.Input>
                      {(segment) => <DateField.Segment segment={segment} />}
                    </DateField.Input>
                    <DateField.Suffix>
                      <DatePicker.Trigger>
                        <DatePicker.TriggerIndicator />
                      </DatePicker.Trigger>
                    </DateField.Suffix>
                  </DateField.Group>

                  <DatePicker.Popover>
                    <Calendar aria-label="Submission date">
                      <Calendar.Header>
                        <Calendar.YearPickerTrigger>
                          <Calendar.YearPickerTriggerHeading />
                          <Calendar.YearPickerTriggerIndicator />
                        </Calendar.YearPickerTrigger>
                        <Calendar.NavButton slot="previous" />
                        <Calendar.NavButton slot="next" />
                      </Calendar.Header>

                      <Calendar.Grid>
                        <Calendar.GridHeader>
                          {(day) => (
                            <Calendar.HeaderCell>{day}</Calendar.HeaderCell>
                          )}
                        </Calendar.GridHeader>
                        <Calendar.GridBody>
                          {(date) => <Calendar.Cell date={date} />}
                        </Calendar.GridBody>
                      </Calendar.Grid>

                      <Calendar.YearPickerGrid>
                        <Calendar.YearPickerGridBody>
                          {({ year }) => (
                            <Calendar.YearPickerCell year={year} />
                          )}
                        </Calendar.YearPickerGridBody>
                      </Calendar.YearPickerGrid>
                    </Calendar>
                  </DatePicker.Popover>
                </DatePicker>

                {/* Additional Info */}
                <Fieldset className="rounded border border-gray-700 p-3">
                  <Label className="font-semibold">
                    Additional Information
                  </Label>

                  {extraFields.map((field) => (
                    <div
                      key={field.id}
                      className="flex flex-wrap items-center gap-2 mb-2"
                    >
                      <TextField className="flex-1">
                        <Input
                          className="border border-gray-700"
                          placeholder="Deployment / GitHub name"
                          value={field.name}
                          onChange={(e) =>
                            handleChange(field.id, "name", e.target.value)
                          }
                        />
                      </TextField>

                      <TextField className="flex-1">
                        <Input
                          className="border border-gray-700"
                          placeholder="Link"
                          value={field.link}
                          onChange={(e) =>
                            handleChange(field.id, "link", e.target.value)
                          }
                        />
                      </TextField>

                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => removeField(field.id)}
                      >
                        ❌
                      </Button>
                    </div>
                  ))}

                  <Button
                    type="button"
                    variant="secondary"
                    className="mt-2"
                    onClick={addField}
                  >
                    + Add More
                  </Button>
                </Fieldset>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button type="submit">
                    <Check /> Update Project
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </Form>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default EditModalProject;
