import * as ImagePicker from "expo-image-picker";
import { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Background from "../components/Background";
import DashboardWrapper from "../components/DashboardWrapper";
import artDanceGalleryData from "../data/artDanceGalleryData";

export default function ArtGallery() {
  const [userUploads, setUserUploads] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeStyle, setActiveStyle] = useState(null);

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [pickedImage, setPickedImage] = useState(null);

  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [stateName, setStateName] = useState("");
  const [showTooltip, setShowTooltip] = useState(false);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert("Permission required to access gallery!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled) {
      setPickedImage(result.assets[0].uri);
      setShowUploadModal(true);
    }
  };

  const handleSaveUpload = () => {
    if (!title || !stateName || !pickedImage || !type) {
      alert("Please fill all fields and select a category!");
      return;
    }

    const newItem = {
      id: Date.now().toString(),
      title: title.trim(),
      type,
      state: stateName.trim(),
      images: [{ uri: pickedImage }],
      isUserUpload: true,
    };

    setUserUploads((prev) => [...prev, newItem]);

    setTitle("");
    setStateName("");
    setType("");
    setPickedImage(null);
    setShowUploadModal(false);
  };

  const combinedData = [...artDanceGalleryData, ...userUploads];

  const categoryItems =
    activeCategory === "User"
      ? userUploads
      : combinedData.filter((item) => item.type === activeCategory);

  const flatImages = useMemo(() => {
    if (!activeStyle) return [];
    return categoryItems
      .filter((item) => item.title === activeStyle)
      .flatMap((item, index) =>
        item.images.map((img, i) => ({
          id: `${item.id}-${i}`,
          source: img,
          title: item.title,
          type: item.type,
          state: item.state,
        }))
      );
  }, [activeStyle, categoryItems]);

  return (
    // Pass showMenuToggle prop: hide menu toggle on category/style pages
    <DashboardWrapper showMenuToggle={!activeCategory && !activeStyle}>
      <Background style={styles.container}>
        {/* CATEGORY LIST */}
        {!activeCategory ? (
          <View style={styles.categoryGrid}>
            <TouchableOpacity
              style={styles.categoryBox}
              onPress={() => setActiveCategory("Art")}
            >
              <Text style={styles.categoryTitle}>🎨 Art Gallery</Text>
              <Text style={styles.categorySubtitle}>Traditional Paintings</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.categoryBox}
              onPress={() => setActiveCategory("Dance")}
            >
              <Text style={styles.categoryTitle}>💃 Dance Gallery</Text>
              <Text style={styles.categorySubtitle}>Classical Dances</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.categoryBox}
              onPress={() => setActiveCategory("Heritage")}
            >
              <Text style={styles.categoryTitle}>🏛️ Indian Heritages</Text>
              <Text style={styles.categorySubtitle}>Famous Monuments</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.categoryBox}
              onPress={() => setActiveCategory("User")}
            >
              <Text style={styles.categoryTitle}>🧑‍🎨 Your Uploads</Text>
              <Text style={styles.categorySubtitle}>Community Gallery</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* HEADER */}
            <View style={styles.headerRowCenter}>
              <TouchableOpacity
                onPress={() =>
                  activeStyle ? setActiveStyle(null) : setActiveCategory(null)
                }
                style={styles.backBtnHeader}
              >
                <Text style={styles.backText}>← Back</Text>
              </TouchableOpacity>
              <Text style={styles.headerTitleCenter}>
                {activeStyle || activeCategory + " Gallery"}
              </Text>
            </View>

            {/* GALLERY LIST */}
            <FlatList
              data={activeStyle ? flatImages : categoryItems}
              keyExtractor={(item) =>
                activeStyle ? item.id : item.id.toString()
              }
              numColumns={2}
              contentContainerStyle={styles.galleryGrid}
              renderItem={({ item }) =>
                activeStyle ? (
                  <View style={styles.card}>
                    <Image source={item.source} style={styles.image} />
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.subtitle}>
                      {item.type} • {item.state}
                    </Text>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => setActiveStyle(item.title)}
                  >
                    <Image source={item.images[0]} style={styles.image} />
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.subtitle}>
                      {item.type} • {item.state}
                    </Text>
                  </TouchableOpacity>
                )
              }
            />
          </>
        )}

        {/* Floating + Button */}
        <View style={styles.fabWrapper}>
          {showTooltip && Platform.OS === "web" && (
            <View style={styles.tooltip}>
              <Text style={styles.tooltipText}>Upload Art / Dance / Heritage</Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.fab}
            onPress={pickImage}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <Text style={styles.fabText}>＋</Text>
          </TouchableOpacity>
        </View>

        {/* Upload Modal */}
        <Modal visible={showUploadModal} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>Add Details</Text>

              {pickedImage && (
                <Image source={{ uri: pickedImage }} style={styles.preview} />
              )}

              <TextInput
                placeholder="Title (e.g. Madhubani / Taj Mahal)"
                placeholderTextColor="#ddd"
                value={title}
                onChangeText={setTitle}
                style={styles.input}
              />

              <Text style={styles.fieldLabel}>Category</Text>
              <View style={styles.typeRow}>
                {["Art", "Dance", "Heritage"].map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.typeBtn,
                      type === item && styles.typeBtnActive,
                    ]}
                    onPress={() => setType(item)}
                  >
                    <Text
                      style={[
                        styles.typeText,
                        type === item && styles.typeTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TextInput
                placeholder="State (e.g. Bihar / Uttar Pradesh)"
                placeholderTextColor="#ddd"
                value={stateName}
                onChangeText={setStateName}
                style={styles.input}
              />

              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => setShowUploadModal(false)}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.saveBtn}
                  onPress={handleSaveUpload}
                >
                  <Text style={styles.saveText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </Background>
    </DashboardWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },

  categoryGrid: { flex: 1, justifyContent: "center", gap: 16 },
  categoryBox: {
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 24,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ffd166",
  },
  categoryTitle: { color: "#ffd166", fontSize: 18, fontWeight: "800" },
  categorySubtitle: { color: "#f1f1f1", fontSize: 13, marginTop: 4 },

  headerRowCenter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    marginTop: 10,
    position: "relative",
  },
  backBtnHeader: { position: "absolute", left: 0 },
  backText: { color: "#ffd166", fontWeight: "700", marginLeft: 10 },
  headerTitleCenter: { color: "#ffd166", fontSize: 20, fontWeight: "800" },

  galleryGrid: { paddingBottom: 80 },

  card: {
    flex: 1,
    margin: 8,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },

  image: { width: "100%", height: 120, borderRadius: 12, marginBottom: 6 },
  title: { color: "#ffd166", fontWeight: "700", textAlign: "center" },
  subtitle: { color: "#f1f1f1", fontSize: 12, textAlign: "center" },

  fabWrapper: {
    position: "absolute",
    right: 16,
    bottom: 20,
    alignItems: "center",
  },
  fab: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#ffd166",
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
  },
  fabText: { fontSize: 32, fontWeight: "900", color: "#221b56" },

  tooltip: {
    backgroundColor: "#221b56",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#ffd166",
  },
  tooltipText: { color: "#ffd166", fontSize: 12 },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.75)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#221b56",
    width: "90%",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#ffd166",
  },
  modalTitle: {
    color: "#ffd166",
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
  },
  preview: { width: "100%", height: 160, borderRadius: 12, marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ffd166",
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    color: "#fff",
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  fieldLabel: { color: "#f1f1f1", fontSize: 13, marginBottom: 6 },
  typeRow: { flexDirection: "row", justifyContent: "space-between" },
  typeBtn: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ffd166",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  typeBtnActive: { backgroundColor: "#ffd166" },
  typeText: { color: "#ffd166", fontWeight: "700" },
  typeTextActive: { color: "#221b56" },
  modalActions: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  cancelBtn: { padding: 10 },
  cancelText: { color: "#f1f1f1" },
  saveBtn: { backgroundColor: "#ffd166", padding: 10, borderRadius: 10 },
  saveText: { fontWeight: "800", color: "#221b56" },
});