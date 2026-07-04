import net.sourceforge.tess4j.Tesseract;
import net.sourceforge.tess4j.TesseractException;

import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.io.File;

public class ProductionOCR {

    static DefaultTableModel model;

    public static void main(String[] args) {

        JFrame frame = new JFrame("Production OCR Data Entry");
        frame.setSize(700, 400);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        JButton button = new JButton("Select Image");

        model = new DefaultTableModel();
        model.addColumn("Material");
        model.addColumn("Quantity");
        model.addColumn("Unit");

        JTable table = new JTable(model);

        JScrollPane scrollPane = new JScrollPane(table);

        button.addActionListener(e -> readImage());

        frame.add(button, "North");
        frame.add(scrollPane, "Center");

        frame.setVisible(true);
    }

    static void readImage() {

        JFileChooser chooser = new JFileChooser();

        int result = chooser.showOpenDialog(null);

        if (result != JFileChooser.APPROVE_OPTION)
            return;

        File file = chooser.getSelectedFile();

        Tesseract tesseract = new Tesseract();

        tesseract.setDatapath("tessdata");

        tesseract.setLanguage("eng");

        try {

            String text = tesseract.doOCR(file);

            parseData(text);

        } catch (TesseractException e) {

            JOptionPane.showMessageDialog(null, e.getMessage());

        }
    }

    static void parseData(String text) {

        model.setRowCount(0);

        String[] lines = text.split("\\n");

        for (String line : lines) {

            String[] data = line.trim().split("\\s+");

            if (data.length >= 3) {

                String material = data[0];
                String quantity = data[1];
                String unit = data[2];

                model.addRow(new Object[]{
                        material,
                        quantity,
                        unit
                });
            }
        }
    }
  }
